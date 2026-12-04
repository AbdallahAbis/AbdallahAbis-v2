import React, { createContext, useEffect } from 'react';

// Runs before React hydrates, so it is inlined as a plain string. Building it
// from Function.prototype.toString() broke in production: the minifier drops
// the function name, which leaves an invalid anonymous function statement.
export const blockingSetInitialColorMode = `(function () {
  function getInitialColorMode() {
    var persisted = window.localStorage.getItem('theme');
    if (typeof persisted === 'string') return persisted;

    var mql = window.matchMedia('(prefers-color-scheme: dark)');
    if (typeof mql.matches === 'boolean') return mql.matches ? 'dark' : 'light';

    return 'dark';
  }

  var colorMode = getInitialColorMode();
  var root = document.documentElement;
  root.style.setProperty('--initial-color-mode', colorMode);
  if (colorMode === 'light') root.setAttribute('data-theme', 'light');
})();
`;
