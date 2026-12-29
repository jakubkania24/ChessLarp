# ChessLarp

Responsywna aplikacja treningowa szachów publikowana jako statyczna strona GitHub Pages.

## Funkcje
- Responsywny interfejs desktop/mobile i plansze mieszczące się w ramkach.
- Animowane przesuwanie figur, podświetlanie legalnych ruchów oraz animacja błędnego ruchu i jego cofnięcie.
- Reset zadania, historia poprzednich pozycji i losowana kolejność zadań.
- Generator unikalnych, legalnych pozycji matowych (mat w jednym) na potrzeby treningu taktyki.
- Trening pamięci pozycyjnej, rozpoznawania pól oraz wizualizacji skoczka.
- Import PGN oraz pobieranie partii z publicznego profilu Chess.com.
- Stockfish 19 lite single-threaded WebAssembly, analiza pozycji, PV i pasek przewagi białych.
- Statystyki zapisywane lokalnie w przeglądarce.

## Uruchomienie
Otwórz stronę GitHub Pages. Wymagane jest połączenie z internetem dla chess.js, fontów, API Chess.com i plików Stockfish.

## Publikacja
GitHub Actions publikuje zawartość repozytorium po pushu do `main`. Źródło GitHub Pages powinno być ustawione na **GitHub Actions**.

## Ograniczenia
- Wbudowany generator puzzli koncentruje się obecnie na matach w jednym ruchu; to nie jest jeszcze pełna baza taktyczna Lichess/Chess.com.
- Stockfish jest pobierany z jsDelivr przy pierwszej analizie. Jeśli CDN, Worker lub WASM są blokowane przez przeglądarkę/sieć, analiza pokaże błąd uruchomienia zamiast udawać wynik.
- Analiza całej partii wykonuje analizę każdej pozycji po kolei i może potrwać.
- Postępy są przechowywane lokalnie i nie synchronizują się między urządzeniami.
- Import partii Chess.com wymaga publicznego profilu i dostępności ich API.

## Technologie
- chess.js 0.10.3
- Stockfish 19 lite single-threaded (WASM, GPL-3.0)
