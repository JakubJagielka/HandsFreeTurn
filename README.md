# HandsFreeTurn — Bezdotykowy przewracacz nut i przepisów ruchami głowy

Projekt zespołowy realizowany w ramach przedmiotu **Aplikacje uczenia maszynowego w systemach interakcji człowiek–maszyna (MLA 2026/2027)** na Politechnice Śląskiej (Wydział Matematyki Stosowanej).

> **Status projektu:** ~50% (ukończone APP.1–APP.2, w trakcie APP.3: działa potok danych syntetycznych, ekstrakcja cech, model bazowy oraz szkielet interfejsu Streamlit; do dokończenia model docelowy, kamera MediaPipe live, testy z użytkownikami i dokumentacja).

## Zespół projektowy i podział ról

| Imię i nazwisko | Rola w projekcie | Główne zadania |
|---|---|---|
| **Jakub Jagiełka** | Dane i ekstrakcja cech (ML Pipeline) | Przygotowanie danych (`src/data.py`), ekstrakcja cech z MediaPipe FaceMesh (`src/features.py`), eksploracja (`notebooks/`) |
| **Dominik Porębski** | Modelowanie i ewaluacja (ML & Testy) | Model bazowy i docelowy (`src/model.py`), strojenie hiperparametrów, testy jednostkowe (`tests/`) |
| **Mikołaj Kołodziej** | Interfejs i badania HCI (UI & Docs) | Prototyp w Streamlit (`src/app.py`), obsługa niepewności i błędów, testy SUS z użytkownikami, dokumentacja LaTeX (`docs/`) |

## Cel i koncepcja (ML + HCI)

Osoby grające na instrumencie (np. pianino, gitara) lub gotujące z przepisu w kuchni mają zajęte albo brudne ręce i nie mogą wygodnie przewijać stron na ekranie.
- **ML:** Klasyfikacja krótkich okien czasowych (15 klatek) na podstawie orientacji głowy (`pitch`, `yaw`, `roll`), wskaźnika otwarcia oczu (`EAR`) i uniesienia brwi, odróżniająca celowy gest sterujący (`next_page`, `prev_page`, `scroll_down`) od naturalnych ruchów podczas czytania (`neutral`).
- **HCI:** Nienachalny interfejs w Streamlit z komunikowaniem pewności modelu, progiem pewności (odrzucanie niepewnych predykcji), mechanizmem *cooldown* oraz przyciskiem szybkiego cofnięcia pomyłki.

## Postęp prac (APP.1 – APP.7)

- [x] **Lab 008 · APP.1:** Karta założeń projektu i podział ról (zapisana w `docs/main.tex`)
- [x] **Lab 009 · APP.2:** Struktura repozytorium, `requirements.txt`, `.gitignore`, środowisko
- [x] **Lab 010 · APP.3 (cz. 1):** Generator danych syntetycznych, ekstrakcja cech okienowych, model bazowy (`LogisticRegression`) i szkielet UI
- [ ] **Lab 011 · APP.4 (cz. 2):** Podpięcie rzeczywistych nagrań z kamery (MediaPipe FaceMesh), ulepszony model (RandomForest/MLP + strojenie), pełna obsługa cooldownu
- [ ] **Lab 012 · APP.5:** Testy jednostkowe docelowego modelu, pomiar opóźnienia (ms) oraz testy użyteczności z 3–5 użytkownikami (SUS)
- [ ] **Lab 013 · APP.6:** Uzupełnienie sekcji 3–5 dokumentacji LaTeX (`docs/main.tex`) i eksport PDF
- [ ] **Lab 014 · APP.7:** Prezentacja Beamer + nagranie demo

## Struktura repozytorium

```text
├── README.md
├── requirements.txt
├── .gitignore
├── data/                    # (ignorowane w git poza ewentualnym README) dane surowe i przetworzone
├── notebooks/
│   └── 01_eksploracja_danych.ipynb
├── src/
│   ├── __init__.py
│   ├── data.py              # generowanie/wczytywanie okien czasowych i podział train/val/test
│   ├── features.py          # ekstrakcja cech kinematycznych z okna (TODO: konwersja 468 punktów FaceMesh)
│   ├── model.py             # model bazowy + ewaluacja (TODO: model docelowy APP.4)
│   └── app.py               # prototyp Streamlit z symulacją gestów i obsługą niepewności
├── tests/
│   ├── conftest.py
│   └── test_model.py
└── docs/
    ├── main.tex             # dokumentacja LaTeX (szablon z platformy)
    └── bib.bib              # bibliografia
```

## Uruchomienie (stan obecny)

1. Utwórz i aktywuj środowisko wirtualne:
   ```bash
   python -m venv .venv
   # Windows PowerShell:
   .venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   ```
2. Uruchom trening i ewaluację modelu bazowego:
   ```bash
   python -m src.model
   ```
3. Uruchom prototyp interfejsu Streamlit:
   ```bash
   streamlit run src/app.py
   ```
4. Uruchom testy jednostkowe:
   ```bash
   pytest
   ```

## Najbliższe TODO dla zespołu

- **@Jakub Jagiełka:** Dodać w `src/features.py` funkcję `extract_landmarks_to_angles()` dla MediaPipe FaceMesh (468 punktów) oraz nagrać po ~30 próbek każdego gestu od członków zespołu (po anonimizacji do samych kątów/cech).
- **@Dominik Porębski:** Zaimplementować w `src/model.py` klasyfikator `RandomForestClassifier` / `HistGradientBoostingClassifier` ze strojeniem hiperparametrów i odblokować pominięte testy w `tests/test_model.py`.
- **@Mikołaj Kołodziej:** Podpiąć strumień z kamery w `src/app.py`, dodać timer *cooldown* (np. 1.5 s po zmianie strony) oraz przygotować protokół testu SUS na Lab 012.
