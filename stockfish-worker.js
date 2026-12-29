/* Stockfish 19 Lite single-threaded loader with CDN failover.
   The JS and matching WASM are fetched from the same origin to avoid mixed builds. */
'use strict';
const STOCKFISH_CDNS = [
  'https://unpkg.com/stockfish@19.0.2/bin/',
  'https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/',
  'https://fastly.jsdelivr.net/npm/stockfish@19.0.2/bin/'
];
let stockfishLoadError = null;
for (const base of STOCKFISH_CDNS) {
  self.Module = {};
  self.Module.locateFile = function (path) { return base + path; };
  try {
    importScripts(base + 'stockfish-19-lite-single.js');
    stockfishLoadError = null;
    break;
  } catch (error) {
    stockfishLoadError = error;
  }
}
if (stockfishLoadError) {
  throw new Error('Nie udało się pobrać Stockfish z żadnego źródła: ' + stockfishLoadError.message);
}
