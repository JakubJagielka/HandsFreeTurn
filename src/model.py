"""Trening, ewaluacja i inferencja modeli klasyfikacji gestów głowy."""

from __future__ import annotations

from pathlib import Path
from typing import Any, Dict, Tuple

import joblib
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix, f1_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

from src.data import CLASSES, generate_synthetic_dataset, split_dataset
from src.features import extract_features_batch, extract_window_features

DEFAULT_MODEL_PATH = Path("models/baseline_logreg.joblib")


def build_baseline_model(seed: int = 42) -> Pipeline:
    """Tworzy prosty model bazowy (APP.3): Standaryzacja + Regresja Logistyczna."""
    return Pipeline(
        [
            ("scaler", StandardScaler()),
            ("clf", LogisticRegression(max_iter=1000, random_state=seed)),
        ]
    )


def train_baseline_model(X_train: np.ndarray, y_train: np.ndarray, seed: int = 42) -> Pipeline:
    """Trenuje model bazowy na oknach czasowych (N, T, 5)."""
    X_feat = extract_features_batch(X_train)
    model = build_baseline_model(seed=seed)
    model.fit(X_feat, y_train)
    return model


def train_improved_model(
    X_train: np.ndarray,
    y_train: np.ndarray,
    X_val: np.ndarray | None = None,
    y_val: np.ndarray | None = None,
) -> Pipeline:
    """Docelowy model dla APP.4 (np. RandomForest / HistGradientBoosting + strojenie).

    TODO(Dominik Porębski):
    1. Przetestować RandomForestClassifier oraz HistGradientBoostingClassifier.
    2. Dodać strojenie hiperparametrów (GridSearchCV / RandomizedSearchCV) z naciskiem na macro-F1
       oraz niski odsetek fałszywych alarmów dla klasy 'neutral'.
    3. Zapisać porównanie wyników (baseline vs model docelowy) do tabeli w docs/.
    """
    raise NotImplementedError("Model docelowy (APP.4) jest jeszcze do zaimplementowania.")


def evaluate_model(model: Pipeline, X_test: np.ndarray, y_test: np.ndarray) -> Dict[str, Any]:
    """Oblicza metryki jakości modelu na zbiorze testowym."""
    X_feat = extract_features_batch(X_test)
    y_pred = model.predict(X_feat)
    return {
        "accuracy": float(accuracy_score(y_test, y_pred)),
        "macro_f1": float(f1_score(y_test, y_pred, average="macro")),
        "confusion_matrix": confusion_matrix(y_test, y_pred),
    }


def predict_window(
    model: Pipeline,
    window: np.ndarray,
    confidence_threshold: float = 0.65,
) -> Tuple[str, Dict[str, float], bool]:
    """Zwraca predykcję dla pojedynczego okna (T, 5) z obsługą niepewności.

    Jeśli maksymalne prawdopodobieństwo < confidence_threshold, akcja nie jest wyzwalana
    (zwraca 'neutral' oraz flagę is_uncertain=True).
    """
    feat = extract_window_features(window).reshape(1, -1)
    probs = model.predict_proba(feat)[0]
    prob_dict = {cls_name: float(p) for cls_name, p in zip(CLASSES, probs)}

    best_idx = int(np.argmax(probs))
    best_prob = float(probs[best_idx])
    best_class = CLASSES[best_idx]

    if best_class != "neutral" and best_prob < confidence_threshold:
        return "neutral", prob_dict, True

    return best_class, prob_dict, False


def save_model(model: Pipeline, path: Path = DEFAULT_MODEL_PATH) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, path)


def load_model(path: Path = DEFAULT_MODEL_PATH) -> Pipeline:
    return joblib.load(path)


def benchmark_inference_ms(model: Pipeline, window: np.ndarray, n_runs: int = 100) -> float:
    """Mierzy średni czas pojedynczej predykcji w ms.

    TODO(Dominik Porębski): Dodać test wydajności w tests/test_model.py (cel: < 30 ms).
    """
    raise NotImplementedError("Benchmark opóźnienia inferencji (APP.5) jest jeszcze TODO.")


if __name__ == "__main__":
    print("Generowanie syntetycznego zbioru danych (APP.3)...")
    X, y = generate_synthetic_dataset(n_samples_per_class=120, seed=42)
    X_train, X_val, X_test, y_train, y_val, y_test = split_dataset(X, y, seed=42)

    print(f"Rozmiar zbiorów -> train: {len(X_train)}, val: {len(X_val)}, test: {len(X_test)}")
    baseline = train_baseline_model(X_train, y_train)
    metrics = evaluate_model(baseline, X_test, y_test)

    print(f"Model bazowy (LogisticRegression) -> Accuracy: {metrics['accuracy']:.3f}, Macro-F1: {metrics['macro_f1']:.3f}")
    print("Macierz pomyłek:")
    print(metrics["confusion_matrix"])

    save_model(baseline, DEFAULT_MODEL_PATH)
    print(f"Zapisano model bazowy do: {DEFAULT_MODEL_PATH}")
