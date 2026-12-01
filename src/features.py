"""Ekstrakcja cech kinematycznych z okien czasowych punktów twarzy."""

from __future__ import annotations

from typing import Sequence

import numpy as np


def extract_window_features(window: np.ndarray) -> np.ndarray:
    """Zamienia jedno okno (T, 5) na wektor cech statystycznych i dynamicznych.

    Dla każdego z 5 kanałów [pitch, yaw, roll, ear, eyebrow_raise] wyznacza:
    - średnią (mean)
    - odchylenie standardowe (std)
    - amplitudę (max - min)
    - przesunięcie netto (last - first)
    - maksymalną wartość bezwzględną różnicy klatka-do-klatki (peak velocity)
    """
    validate_window(window)

    mean = np.mean(window, axis=0)
    std = np.std(window, axis=0)
    ptp = np.ptp(window, axis=0)
    delta = window[-1] - window[0]
    diffs = np.diff(window, axis=0)
    peak_vel = np.max(np.abs(diffs), axis=0) if len(diffs) > 0 else np.zeros(5)

    return np.concatenate([mean, std, ptp, delta, peak_vel]).astype(np.float32)


def validate_window(window: np.ndarray) -> None:
    """Sprawdza kształt i poprawność liczbową pojedynczego okna (T, 5)."""
    if window.ndim != 2 or window.shape[1] != 5:
        raise ValueError(f"Oczekiwano okna (T, 5), otrzymano {window.shape}")
    if not np.isfinite(window).all():
        raise ValueError("Okno zawiera wartości NaN lub Inf.")


def extract_features_batch(windows: np.ndarray) -> np.ndarray:
    """Przetwarza paczkę okien (N, T, 5) na macierz cech (N, 25)."""
    if windows.ndim != 3:
        raise ValueError(f"Oczekiwano tablicy 3D (N, T, 5), otrzymano {windows.shape}")
    return np.vstack([extract_window_features(w) for w in windows])


def landmarks_to_frame_vector(landmarks: Sequence[tuple[float, float, float]]) -> np.ndarray:
    """Konwertuje 468 punktów MediaPipe FaceMesh na wektor [pitch, yaw, roll, ear, eyebrow_raise].

    TODO(Jakub Jagiełka):
    1. Policzyć kąty głowy (pitch, yaw, roll) przez cv2.solvePnP na kluczowych punktach twarzy
       (czubek nosa, podbródek, kąciki oczu, kąciki ust).
    2. Policzyć Eye Aspect Ratio (EAR) dla lewego i prawego oka.
    3. Policzyć znormalizowaną wysokość uniesienia brwi względem linii oczu.
    """
    raise NotImplementedError("Ekstrakcja kątów z 468 punktów FaceMesh jest jeszcze TODO (APP.4).")
