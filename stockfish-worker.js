/* Same-origin worker bootstrap for Stockfish 19 Lite single-threaded WASM. */
'use strict';
const STOCKFISH_CDN = 'https://cdn.jsdelivr.net/npm/stockfish@19.0.2/';
self.Module = self.Module || {};
self.Module.locateFile = function (path) {
  return STOCKFISH_CDN + path;
};
importScripts(STOCKFISH_CDN + 'stockfish-19-lite-single.js');
