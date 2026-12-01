"""Testy jednostkowe potoku ML dla HandsFreeTurn."""

import numpy as np
import pytest

from src.data import CLASSES, WINDOW_SIZE
from src.features import extract_window_features
from src.model import benchmark_inference_ms, predict_window, train_improved_model


def test_extract_window_features_shape():
    window = np.zeros((WINDOW_SIZE, 5), dtype=np.float32)
    feats = extract_window_features(window)
    assert feats.shape == (25,)


def test_extract_window_features_rejects_nan():
    window = np.zeros((WINDOW_SIZE, 5), dtype=np.float32)
    window[0, 0] = np.nan
    with pytest.raises(ValueError, match="NaN"):
        extract_window_features(window)


def test_prediction_is_probability_distribution(trained_baseline):
    window = np.zeros((WINDOW_SIZE, 5), dtype=np.float32)
    action, probs, is_uncertain = predict_window(trained_baseline, window)
    values = np.array([probs[c] for c in CLASSES])
    assert action in CLASSES
    assert np.isclose(values.sum(), 1.0)
    assert (values >= 0.0).all()
    assert isinstance(is_uncertain, bool)


def test_uncertain_prediction_falls_back_to_neutral(trained_baseline):
    # Zerowe okno przy bardzo wysokim progu pewności nie powinno wyzwalać zmiany strony
    window = np.zeros((WINDOW_SIZE, 5), dtype=np.float32)
    action, _, _ = predict_window(trained_baseline, window, confidence_threshold=0.99)
    assert action == "neutral"


def test_baseline_f1_is_reasonable(baseline_f1):
    assert baseline_f1 > 0.70


@pytest.mark.skip(reason="TODO(Dominik Porębski) APP.4: odblokować po implementacji train_improved_model")
def test_improved_model_beats_baseline(dataset_splits, baseline_f1):
    X_train, X_val, X_test, y_train, y_val, y_test = dataset_splits
    model = train_improved_model(X_train, y_train, X_val, y_val)
    from src.model import evaluate_model

    f1 = evaluate_model(model, X_test, y_test)["macro_f1"]
    assert f1 >= baseline_f1


@pytest.mark.skip(reason="TODO(Dominik Porębski) APP.5: odblokować po dodaniu benchmark_inference_ms")
def test_inference_latency_under_30ms(trained_baseline):
    window = np.zeros((WINDOW_SIZE, 5), dtype=np.float32)
    avg_ms = benchmark_inference_ms(trained_baseline, window)
    assert avg_ms < 30.0
