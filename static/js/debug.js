(() => {
  'use strict';
  const CONFIG = Object.freeze({
    appName: 'La tiendita de Mister Ogui',
    build: { version: 'v2.0.0', ts: new Date().toISOString() },
    features: { verbose: false }
  });
  const state = { timers: new Map() };
  const dev = Object.freeze({
    version: CONFIG.build.version,
    enableVerbose(v){ CONFIG.features.verbose = !!v; return CONFIG.features.verbose; },
    start(l='default'){ state.timers.set(l, performance.now()); },
    stop(l='default'){ const t0=state.timers.get(l); if(t0==null) return 0; const ms=performance.now()-t0; state.timers.delete(l); return Math.round(ms); },
    dump(){
      console.groupCollapsed('%c'+CONFIG.appName+' · diagnostics','color:#e05a00');
      console.table({version:CONFIG.build.version, buildTs:CONFIG.build.ts, ua:navigator.userAgent});
      console.groupEnd(); return true;
    },
    log(...a){ if(CONFIG.features.verbose) console.log('[dev]',...a); }
  });
  window.__misterOgui = Object.freeze({ name: CONFIG.appName, version: CONFIG.build.version, dev });
})();
