"""Fikstury pytest dla projektu HandsFreeTurn."""

import pytest

from src.data import generate_synthetic_dataset, split_dataset
from src.model import evaluate_model, train_baseline_model


@pytest.fixture(scope="session")
def dataset_splits():
    X, y = generate_synthetic_dataset(n_samples_per_class=60, seed=42)
    return split_dataset(X, y, seed=42)


@pytest.fixture(scope="session")
def trained_baseline(dataset_splits):
    X_train, _, _, y_train, _, _ = dataset_splits
    return train_baseline_model(X_train, y_train, seed=42)


@pytest.fixture(scope="session")
def baseline_f1(trained_baseline, dataset_splits):
    _, _, X_test, _, _, y_test = dataset_splits
    metrics = evaluate_model(trained_baseline, X_test, y_test)
    return metrics["macro_f1"]
