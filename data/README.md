# Dane projektu HandsFreeTurn

Katalog `data/` przechowuje lokalnie surowe i przetworzone próbki (ignorowane przez `.gitignore`, aby nie umieszczać danych biometrycznych ani dużych plików w repozytorium).

## Zasady (RODO / prywatność)
- Nie zapisujemy nagrań wideo twarzy na dysku.
- Z kamery zapisujemy wyłącznie zanonimizowane wektory kątów głowy i wskaźników mimiki (`pitch`, `yaw`, `roll`, `ear`, `eyebrow_raise`).
- Na etapie **APP.3** dane są generowane syntetycznie przez `src/data.py`.

## TODO (APP.4)
- [ ] Zebrać po ~30 próbek każdego gestu od członków zespołu (za świadomą zgodą) do `data/processed/team_gestures.csv`.
