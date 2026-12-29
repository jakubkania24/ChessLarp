# ChessLarp

Responsywna aplikacja treningowa szachów publikowana przez GitHub Pages.

## Funkcje
- Interaktywna szachownica oparta na chess.js i legalne ruchy w zadaniach.
- Informacja o błędnym ruchu, cofnięcie i czerwone podświetlenie.
- Trening pamięci pozycyjnej oraz rozpoznawania pól z automatycznym przejściem po poprawnej odpowiedzi.
- Import PGN oraz pobieranie ostatnich partii z publicznego profilu Chess.com.
- Nawigacja responsywna i lokalny zapis postępów.
- Próba uruchomienia Stockfish w przeglądarce; gdy Worker/CDN/WASM nie zadziała, aplikacja uczciwie pokazuje wyłącznie uproszczoną ocenę materiału.

## Uruchomienie
Po wdrożeniu otwórz stronę GitHub Pages. Do działania wymagane jest połączenie z internetem (biblioteka szachowa, fonty, opcjonalny Stockfish).

## Publikacja
Workflow GitHub Actions publikuje zawartość repozytorium po pushu do main. W razie potrzeby wybierz Settings -> Pages -> Build and deployment -> Source: GitHub Actions.

## Ograniczenia
- Wbudowana pula puzzli jest mała i demonstracyjna, nie jest jeszcze pełną bazą tysięcy zadań.
- Stockfish zależy od dostępności zewnętrznego pliku i obsługi Worker/WASM w przeglądarce. Nie deklarujemy analizy silnikowej, jeśli silnik nie wystartował.
- Postępy zapisują się lokalnie i nie synchronizują między urządzeniami.
- Import partii Chess.com wymaga publicznego profilu i dostępności ich API.
