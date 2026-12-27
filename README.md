# FitBalance44: strona aplikacji

Strona z opisem, polityką prywatności i regulaminem aplikacji Android FitBalance44 (React + Vite, GitHub Pages).
Ten sam szablon co `finance-44`.

| Strona               | Adres                                                              |
| -------------------- | ------------------------------------------------------------------ |
| Główna               | https://m-dominiak-company44.github.io/fitbalance-44/              |
| Polityka prywatności | https://m-dominiak-company44.github.io/fitbalance-44/?page=privacy |
| Regulamin            | https://m-dominiak-company44.github.io/fitbalance-44/?page=terms   |

`&lng=pl` albo `&lng=en` w adresie wybiera język. Do obu dokumentów linkuje aplikacja i Google Play, więc nie zmieniaj adresów.

## Zmiana treści

Teksty są w `src/locales/{pl,en}/translation.json`; oba pliki muszą mieć te same sekcje.
Po zmianie dokumentu popraw jego datę (`privacy.updated`, `terms.updated`).

## Komendy

- `npm install`: zależności (jednorazowo)
- `npm run dev`: podgląd lokalny
- `npm run deploy`: build i publikacja na gałęzi `gh-pages`
