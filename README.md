# ChessLarp

Responsywna aplikacja treningowa szachów publikowana jako statyczna strona GitHub Pages.

## Funkcje
- Responsywny interfejs desktop/mobile i odświeżona, kontrastowa szachownica z wyraźnie odróżnionymi figurami.
- Płynne animacje ruchów, podświetlanie figur i pól, oznaczanie jakości ruchów kolorami oraz rysowanie strzałek prawym przyciskiem myszy.
- Puzzle z różnymi motywami taktycznymi z bazy Lichess (ponad 6 mln zadań); aplikacja pobiera losową paczkę z datasetu Hugging Face, weryfikuje legalność sekwencji i ma lokalny zestaw awaryjny.
- Osobny filtr zadań Lichess Daily oraz tryby wszystkich motywów i taktyki.
- Trening pamięci pozycyjnej, rozpoznawania pól oraz osobno wydzielony, większy trening na ślepo.
- Import PGN oraz pobieranie partii z publicznego profilu Chess.com.
- Stockfish 19 lite single-threaded WebAssembly, analiza pozycji i całej partii, wariant PV oraz pasek przewagi.
- Podsumowanie partii: dokładność procentowa obu stron i łącznie, etykiety Brilliant/Great/Best/Excellent/Good/Inaccuracy/Mistake/Blunder, licznik kategorii i lista najważniejszych momentów.
- Statystyki zapisywane lokalnie w przeglądarce.

## Uruchomienie
Otwórz stronę GitHub Pages. Wymagane jest połączenie z internetem dla chess.js, fontów, API Chess.com i plików Stockfish.

## Publikacja
GitHub Actions publikuje zawartość repozytorium po pushu do `main`. Źródło GitHub Pages powinno być ustawione na **GitHub Actions**.

## Ograniczenia
- Baza Lichess jest pobierana zewnętrznie i wymaga internetu; jeśli API datasetu jest niedostępne, pozostaje lokalne zadanie awaryjne oraz próba pobrania zadania dnia.
- Dokładność procentowa jest przybliżonym wskaźnikiem wyliczanym z ocen Stockfish na kolejnych pozycjach, a nie oficjalną oceną Chess.com/Lichess. Kategorie ruchów również są heurystyką opartą na zmianie oceny silnika.
- Stockfish jest pobierany z jsDelivr przy pierwszej analizie. Jeśli CDN, Worker lub WASM są blokowane przez przeglądarkę/sieć, analiza pokaże błąd uruchomienia.
- Analiza całej partii wykonuje analizę każdej pozycji po kolei i może potrwać.
- Postępy są przechowywane lokalnie i nie synchronizują się między urządzeniami.
- Import partii Chess.com wymaga publicznego profilu i dostępności ich API.

## Technologie
- chess.js 0.10.3
- Stockfish 19 lite single-threaded (WASM, GPL-3.0)
