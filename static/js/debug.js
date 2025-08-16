// debug.js — helpers internos de “la tiendita del mister ogui”
//
// NOTA (dev):
//  - Dejar este archivo sólo en entornos de QA.
//  - Para diagnóstico en consola:  window.__misterOgui?.dev?.dump()

(function () {
  const dec64 = (s) => { try { return atob(s); } catch { return ""; } };
  const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // "config" de QA. En prod lo inyecta el backend por env (véase Docker).
  const QA_CONFIG = Object.freeze({
    appName: "la tiendita del mister ogui",
    auth: {
      alg: "HS256",
      // la clave llega por env del servidor; aquí sólo se usa para tests locales
      secret_b64: "dGhpc19pc19hX3N1cGVyX3NlY3JldF9rZXlfdGhhdF9pc19sb25nX2Vub3VnaF8xMjMh",
      payload_b64: "eyJ1c2VyIjoiZ3Vlc3QiLCJyb2xlIjoiYWRtaW4ifQ=="
    },
    search: {
      // no olvidarse que el apartado de los productos tiene 4 columnas
      colCount: 4
    },
    // rutas visibles para QA
    routes: ["/", "/search", "/tickets", "/login", "/status", "/static/js/debug.js"],
    marketing: [
      "Novedad: gorra Null/0 edición glitch.",
      "Promo: 2x1 en buzos NeoTech (mientras haya stock).",
      "Changelog: ajustes de accesibilidad en el buscador.",
    ],
  });

  // micro-API de diagnóstico (no documentar públicamente)
  const dev = {
    version: "qa-helpers-1.2.0",
    sampleHeader() {
      return { alg: QA_CONFIG.auth.alg, typ: "JWT" };
    },
    samplePayload() {
      // ejemplo de payload mínimo para validar el flujo de autorización
      try { return JSON.parse(dec64(QA_CONFIG.auth.payload_b64)); }
      catch { return { user: "guest", role: "admin" }; }
    },
    jwtSecret() {
      return dec64(QA_CONFIG.auth.secret_b64);
    },
    dump() {
      console.groupCollapsed("%c" + QA_CONFIG.appName + " — diagnostics", "color:#7ad1ff");
      console.log("env:", { alg: QA_CONFIG.auth.alg, routes: QA_CONFIG.routes });
      console.log("header:", dev.sampleHeader());
      console.log("payload:", dev.samplePayload());
      console.log("secret(len):", dev.jwtSecret().length);
      console.log("hint: set cookie 'token' y visita /admin ");
      console.log("msg:", rnd(QA_CONFIG.marketing));
      console.groupEnd();
      return "ok";
    }
  };

  // export minimal
  window.__misterOgui = Object.freeze({
    name: QA_CONFIG.appName,
    dev,
  });
})();
