# ChessLarp

Responsywna aplikacja treningowa szachów publikowana jako statyczna strona GitHub Pages.

## Funkcje
- Responsywny interfejs desktop/mobile i odświeżona, kontrastowa szachownica z wyraźnie odróżnionymi figurami.
- Płynne animacje ruchów, przeciąganie figur na planszy, podświetlanie figur i pól, czerwone znaczniki pól prawym kliknięciem oraz przełączane strzałki rysowane prawym przyciskiem myszy.
- Regulacja rozmiaru szachownicy w puzzlach, analizie i ćwiczeniach pamięci.
- Oddzielne kategorie treningu umysłu: pamięć pozycji, rozpoznawanie pól i trening na ślepo.
- Puzzle z różnymi motywami taktycznymi z bazy Lichess (ponad 6 mln zadań); aplikacja pobiera losową paczkę z datasetu Hugging Face, weryfikuje legalność sekwencji i ma lokalny zestaw awaryjny.
- Osobny filtr zadań Lichess Daily oraz tryby wszystkich motywów i taktyki.
- Zwijany panel wyboru partii, import PGN oraz pobieranie partii z publicznego profilu Chess.com z filtrami trybu gry.
- Stockfish 19 lite single-threaded WebAssembly uruchamiany w osobnym workerze z tego samego hosta; analiza pozycji i całej partii, wariant PV oraz pasek przewagi.
- Podsumowanie partii: dokładność procentowa obu stron i łącznie, etykiety Brilliant/Great/Best/Excellent/Good/Inaccuracy/Mistake/Blunder, licznik kategorii i lista najważniejszych momentów.
- Statystyki zapisywane lokalnie w przeglądarce.

## Uruchomienie
Otwórz stronę GitHub Pages. Wymagane jest połączenie z internetem dla chess.js, fontów, API Chess.com i plików Stockfish.

## Publikacja
GitHub Actions publikuje zawartość repozytorium po pushu do `main`. Źródło GitHub Pages powinno być ustawione na **GitHub Actions**.

## Ograniczenia
- Baza Lichess jest pobierana zewnętrznie i wymaga internetu; jeśli API datasetu jest niedostępne, pozostaje lokalne zadanie awaryjne oraz próba pobrania zadania dnia.
- Dokładność procentowa jest przybliżonym wskaźnikiem wyliczanym z ocen Stockfish na kolejnych pozycjach, a nie oficjalną oceną Chess.com/Lichess. Kategorie ruchów również są heurystyką opartą na zmianie oceny silnika.
- Plik Workera jest częścią repozytorium, a sam silnik WASM pobiera się z jsDelivr przy pierwszej analizie. Jeśli CDN lub WASM są blokowane przez przeglądarkę/sieć, analiza pokaże błąd uruchomienia.
- Analiza całej partii ocenia pozycje po kolei z krótszym limitem czasu na pozycję; długość zależy od liczby półruchów i wydajności urządzenia.
- Postępy są przechowywane lokalnie i nie synchronizują się między urządzeniami.
- Import partii Chess.com wymaga publicznego profilu i dostępności ich API.

## Technologie
- chess.js 0.10.3
- Stockfish 19 lite single-threaded (WASM, GPL-3.0)


### Ostatnie poprawki interfejsu i analizy
- Stockfish 19 Lite uruchamia się przez osobny Worker z automatycznym przełączeniem pomiędzy źródłami CDN (w tym poprawną ścieżką pakietu `/bin/`).
- Oceny Chess.com (Rapid, Blitz, Bullet i Daily) są pobierane razem z listą partii.
- Rysowanie adnotacji usuwa poprzednią warstwę SVG przed ponownym renderowaniem; powtórzenie tej samej strzałki lub znacznika usuwa ją.
- Zaznaczenie figury usuwa adnotacje, a przeciąganie pokazuje legalne pola docelowe.
