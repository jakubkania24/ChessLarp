/* Stockfish 19 Lite single-threaded loader.
   IMPORTANT: the Emscripten bundle asks locateFile() for "stockfish.wasm";
   the published npm asset is named "stockfish-19-lite-single.wasm". */
'use strict';
const STOCKFISH_CDNS = [
  'https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/',
  'https://unpkg.com/stockfish@19.0.2/bin/',
  'https://fastly.jsdelivr.net/npm/stockfish@19.0.2/bin/'
];
let lastLoadError = null;
for (const base of STOCKFISH_CDNS) {
  self.Module = {
    locateFile: function (path) {
      if (/\\.wasm(?:$|[?#])/.test(path)) {
        return base + 'stockfish-19-lite-single.wasm';
      }
      return base + path;
    },
    print: function (line) { self.postMessage(String(line)); },
    printErr: function (line) { self.postMessage('info string Stockfish: ' + String(line)); }
  };
  try {
    importScripts(base + 'stockfish-19-lite-single.js');
    lastLoadError = null;
    break;
  } catch (error) {
    lastLoadError = error;
  }
}
if (lastLoadError) {
  throw new Error('Nie udało się pobrać pliku JS Stockfish: ' + lastLoadError.message);
}
