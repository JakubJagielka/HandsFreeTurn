"""Prototyp warstwy interakcji (UI) w Streamlit dla HandsFreeTurn.

Uruchomienie:
    streamlit run src/app.py
"""

from __future__ import annotations

import numpy as np
import streamlit as st

from src.data import CLASSES, WINDOW_SIZE, generate_synthetic_dataset, split_dataset
from src.model import DEFAULT_MODEL_PATH, load_model, predict_window, train_baseline_model

SAMPLE_PAGES = [
    {
        "title": "Strona 1/4 — Przepis: Szybkie risotto z grzybami (Składniki)",
        "body": (
            "- 300 g ryżu arborio\n"
            "- 250 g pieczarek lub borowików\n"
            "- 1 l bulionu warzywnego\n"
            "- 1 cebula szalotka, 2 ząbki czosnku\n"
            "- 50 g parmezanu, 2 łyżki masła\n"
        ),
    },
    {
        "title": "Strona 2/4 — Krok 1: Podsmażenie bazy",
        "body": (
            "1. Posiekaj drobno szalotkę i czosnek.\n"
            "2. Rozgrzej oliwę z łyżką masła na głębokiej patelni.\n"
            "3. Szklić cebulę przez 3 minuty na średnim ogniu (nie rumienić).\n"
            "4. Dodaj pokrojone grzyby i smaż aż odparuje woda."
        ),
    },
    {
        "title": "Strona 3/4 — Krok 2: Stopniowe dodawanie bulionu",
        "body": (
            "1. Wsyp ryż arborio i mieszaj przez ok. 1 minutę, aż stanie się lekko szklisty.\n"
            "2. Wlewaj po jednej chochli gorącego bulionu.\n"
            "3. Kolejną porcję dolewaj dopiero wtedy, gdy ryż wchłonie poprzednią."
        ),
    },
    {
        "title": "Strona 4/4 — Krok 3: Wykończenie (Mantecatura)",
        "body": (
            "1. Po ok. 18 minutach zdejmij patelnię z ognia.\n"
            "2. Dodaj zimne masło i starty parmezan.\n"
            "3. Energicznie wymieszaj, przykryj na 2 minuty i podawaj od razu."
        ),
    },
]


@st.cache_resource
def get_model():
    """Ładuje model bazowy lub trenuje go w locie, jeśli plik nie istnieje."""
    if DEFAULT_MODEL_PATH.exists():
        return load_model(DEFAULT_MODEL_PATH)
    X, y = generate_synthetic_dataset(n_samples_per_class=100, seed=42)
    X_train, _, _, y_train, _, _ = split_dataset(X, y, seed=42)
    return train_baseline_model(X_train, y_train)


def build_simulated_window(yaw_amp: float, pitch_amp: float, eyebrow_amp: float) -> np.ndarray:
    """Tworzy syntetyczne okno 15 klatek na podstawie parametrów z panelu symulacji."""
    t = np.linspace(0.0, 1.0, WINDOW_SIZE)
    pulse = np.sin(np.pi * t)
    window = np.zeros((WINDOW_SIZE, 5), dtype=np.float32)
    window[:, 0] = pitch_amp * pulse  # pitch
    window[:, 1] = yaw_amp * pulse    # yaw
    window[:, 2] = 0.2 * yaw_amp * pulse
    window[:, 3] = 0.30
    window[:, 4] = eyebrow_amp * pulse
    return window


def apply_action(action: str) -> None:
    """Aktualizuje numer strony i zapisuje historię do cofania błędów."""
    current = st.session_state.page_idx
    if action == "next_page" and current < len(SAMPLE_PAGES) - 1:
        st.session_state.prev_page_idx = current
        st.session_state.page_idx += 1
    elif action == "prev_page" and current > 0:
        st.session_state.prev_page_idx = current
        st.session_state.page_idx -= 1


def main() -> None:
    st.set_page_config(page_title="HandsFreeTurn — Prototyp ML + HCI", layout="wide")
    st.title("HandsFreeTurn — Bezdotykowy przewracacz stron")
    st.caption("Prototyp APP.3 (model bazowy + symulacja interakcji). Zespół: J. Jagiełka, D. Porębski, M. Kołodziej")

    if "page_idx" not in st.session_state:
        st.session_state.page_idx = 0
    if "prev_page_idx" not in st.session_state:
        st.session_state.prev_page_idx = None
    if "last_prediction" not in st.session_state:
        st.session_state.last_prediction = None

    model = get_model()

    with st.sidebar:
        st.header("Ustawienia HCI")
        threshold = st.slider(
            "Próg pewności modelu",
            min_value=0.40,
            max_value=0.95,
            value=0.65,
            step=0.05,
            help="Poniżej tego progu system traktuje gest jako niepewny i nie zmienia strony.",
        )

        st.divider()
        st.subheader("Tryb wejścia")
        input_mode = st.radio(
            "Źródło sygnału",
            ["Symulator ruchu głowy (APP.3)", "Kamera na żywo — MediaPipe (TODO APP.4)"],
        )

        st.divider()
        if st.button("Wróć na stronę 1"):
            st.session_state.prev_page_idx = st.session_state.page_idx
            st.session_state.page_idx = 0
            st.rerun()

    col_doc, col_ctrl = st.columns([2, 1])

    with col_doc:
        page = SAMPLE_PAGES[st.session_state.page_idx]
        st.subheader(page["title"])
        st.markdown(page["body"])

        nav_c1, nav_c2, nav_c3 = st.columns(3)
        with nav_c1:
            if st.button("⬅ Poprzednia (ręcznie)", disabled=st.session_state.page_idx == 0):
                apply_action("prev_page")
                st.rerun()
        with nav_c2:
            if st.button(
                "↩ Cofnij ostatnią zmianę",
                disabled=st.session_state.prev_page_idx is None,
                help="Szybkie cofnięcie w razie fałszywego alarmu modelu.",
            ):
                st.session_state.page_idx = st.session_state.prev_page_idx
                st.session_state.prev_page_idx = None
                st.rerun()
        with nav_c3:
            if st.button(
                "Następna (ręcznie) ➡",
                disabled=st.session_state.page_idx == len(SAMPLE_PAGES) - 1,
            ):
                apply_action("next_page")
                st.rerun()

    with col_ctrl:
        st.subheader("Panel sterowania gestem")

        if input_mode.startswith("Kamera"):
            # TODO(Mikołaj Kołodziej): Podpiąć strumień wideo (OpenCV / streamlit-webrtc)
            # oraz funkcję landmarks_to_frame_vector() z src/features.py.
            # Dodać bufor 15 klatek oraz cooldown (np. 1.5 s) po wyzwoleniu zmiany strony.
            st.warning(
                "Moduł kamery na żywo (MediaPipe FaceMesh + cooldown) jest jeszcze w przygotowaniu (TODO APP.4)."
            )
        else:
            yaw_amp = st.slider("Skręt głowy (yaw, st.)", -30.0, 30.0, 0.0, 1.0)
            pitch_amp = st.slider("Kiwnięcie głową (pitch, st.)", -25.0, 25.0, 0.0, 1.0)
            eyebrow_amp = st.slider("Uniesienie brwi", 0.0, 0.30, 0.0, 0.02)

            if st.button("Wyślij okno gestu do modelu", type="primary"):
                window = build_simulated_window(yaw_amp, pitch_amp, eyebrow_amp)
                action, probs, is_uncertain = predict_window(
                    model, window, confidence_threshold=threshold
                )
                st.session_state.last_prediction = (action, probs, is_uncertain)
                if action in ("next_page", "prev_page"):
                    apply_action(action)
                st.rerun()

        if st.session_state.last_prediction is not None:
            action, probs, is_uncertain = st.session_state.last_prediction
            st.divider()
            st.markdown(f"**Rozpoznana akcja:** `{action}`")
            if is_uncertain:
                st.info("Pewność modelu poniżej progu — zignorowano gest (bezpieczny fallback).")
            for cls_name in CLASSES:
                st.progress(probs[cls_name], text=f"{cls_name}: {probs[cls_name]:.2%}")

    # TODO(Mikołaj Kołodziej): Dodać w APP.5 prosty logger zdarzeń sesji (czas zadania, liczba cofnięć)
    # na potrzeby testów użyteczności z 3-5 użytkownikami i ankiety SUS.


if __name__ == "__main__":
    main()
