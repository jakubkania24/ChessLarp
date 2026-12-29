/* Stockfish.js browser-worker bootstrap.
   The upstream engine reads the WASM URL from this worker's URL hash.
   Pass the exact matching .wasm URL in the hash before importScripts(). */
'use strict';
const encodedWasmUrl = self.location.hash.slice(1).split(',')[0];
if (!encodedWasmUrl) {
  throw new Error('Brak adresu pliku WASM Stockfish w adresie Workera.');
}
const wasmUrl = decodeURIComponent(encodedWasmUrl);
if (!/^https:\/\//i.test(wasmUrl) || !/stockfish-19-lite-single\.wasm(?:$|[?#])/i.test(wasmUrl)) {
  throw new Error('Nieprawidłowy adres pliku WASM Stockfish: ' + wasmUrl);
}
const engineBaseUrl = wasmUrl.slice(0, wasmUrl.lastIndexOf('/') + 1);
importScripts(engineBaseUrl + 'stockfish-19-lite-single.js');
