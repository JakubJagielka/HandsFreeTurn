"""Moduł wczytywania i generowania danych dla HandsFreeTurn.

Każda próbka to okno czasowe o długości WINDOW_SIZE klatek (domyślnie 15 klatek ≈ 0.5 s przy 30 FPS)
z 5 kanałami: [pitch, yaw, roll, ear, eyebrow_raise].
"""

from __future__ import annotations

from pathlib import Path
from typing import Tuple

import numpy as np
from sklearn.model_selection import train_test_split

CLASSES = ("neutral", "next_page", "prev_page", "scroll_down")
CHANNEL_NAMES = ("pitch", "yaw", "roll", "ear", "eyebrow_raise")
WINDOW_SIZE = 15


def generate_synthetic_dataset(
    n_samples_per_class: int = 120,
    window_size: int = WINDOW_SIZE,
    seed: int = 42,
) -> Tuple[np.ndarray, np.ndarray]:
    """Generuje syntetyczne okna czasowe gestów głowy i mimiki do etapu APP.3.

    Zwraca:
        X: tablica o kształcie (n_samples, window_size, 5)
        y: wektor etykiet całkowitych (0..3) odpowiadających CLASSES
    """
    if n_samples_per_class <= 0:
        raise ValueError("n_samples_per_class musi być liczbą dodatnią.")

    rng = np.random.default_rng(seed)
    t = np.linspace(0.0, 1.0, window_size)

    samples = []
    labels = []

    for label_idx, cls_name in enumerate(CLASSES):
        for _ in range(n_samples_per_class):
            seq = rng.normal(0.0, 1.2, size=(window_size, len(CHANNEL_NAMES)))
            # Bazowe wartości EAR (ok. 0.30) i uniesienia brwi (ok. 0.0)
            seq[:, 3] = 0.30 + rng.normal(0.0, 0.015, size=window_size)
            seq[:, 4] = rng.normal(0.0, 0.02, size=window_size)

            pulse = np.sin(np.pi * t)  # płynny ruch w oknie 0.5 s

            if cls_name == "neutral":
                # Lekkie kołysanie lub powolne czytanie bez wyraźnego impulsu
                seq[:, 0] += rng.normal(0.0, 1.5)
                seq[:, 1] += np.linspace(-2.0, 2.0, window_size) * rng.uniform(-0.5, 0.5)
            elif cls_name == "next_page":
                # Wyraźny skręt głowy w prawo (yaw > 0) + lekkie pochylenie
                amp = rng.uniform(16.0, 28.0)
                seq[:, 1] += amp * pulse
                seq[:, 2] += rng.uniform(2.0, 6.0) * pulse
            elif cls_name == "prev_page":
                # Wyraźny skręt głowy w lewo (yaw < 0)
                amp = rng.uniform(16.0, 28.0)
                seq[:, 1] -= amp * pulse
                seq[:, 2] -= rng.uniform(2.0, 6.0) * pulse
            elif cls_name == "scroll_down":
                # Krótkie kiwnięcie głową w dół (pitch < 0) + lekkie uniesienie brwi
                amp = rng.uniform(14.0, 24.0)
                seq[:, 0] -= amp * pulse
                seq[:, 4] += rng.uniform(0.12, 0.25) * pulse

            samples.append(seq)
            labels.append(label_idx)

    X = np.asarray(samples, dtype=np.float32)
    y = np.asarray(labels, dtype=np.int64)
    return X, y


def load_recorded_csv(csv_path: Path) -> Tuple[np.ndarray, np.ndarray]:
    """Wczytuje nagrane i zanonimizowane okna cech z pliku CSV.

    TODO(Jakub Jagiełka): Zaimplementować po zebraniu własnych próbek z MediaPipe
    (kolumny: sample_id, frame_idx, pitch, yaw, roll, ear, eyebrow_raise, label).
    Pamiętać o walidacji brakujących klatek (NaN) i wyrównaniu długości okna!
    """
    raise NotImplementedError(
        f"Wczytywanie nagrań z {csv_path} nie jest jeszcze zaimplementowane (TODO APP.4)."
    )


def split_dataset(
    X: np.ndarray,
    y: np.ndarray,
    test_size: float = 0.2,
    val_size: float = 0.15,
    seed: int = 42,
) -> Tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
    """Dzieli zbiór na treningowy, walidacyjny i testowy ze stratyfikacją."""
    X_train_val, X_test, y_train_val, y_test = train_test_split(
        X, y, test_size=test_size, random_state=seed, stratify=y
    )
    relative_val = val_size / (1.0 - test_size)
    X_train, X_val, y_train, y_val = train_test_split(
        X_train_val,
        y_train_val,
        test_size=relative_val,
        random_state=seed,
        stratify=y_train_val,
    )
    return X_train, X_val, X_test, y_train, y_val, y_test
