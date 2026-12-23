/* SCHICGIRL — Le Studio Premium : les données du Studio appartiennent à UN compte.
   Chargé AVANT studio.page.js, qui lit localStorage « schic_studio » dès son
   démarrage.

   Avant, cette clé était commune à tout le navigateur : une deuxième personne
   qui se connectait voyait le prénom et la progression de la première, et
   ces données partaient ensuite dans SON compte. Ici on note à qui elles
   appartiennent ; si le compte connecté est un autre, on range celles de
   l'ancien de côté (il les retrouve à son retour) et on repart propre. */
(function () {
  "use strict";
  var STATE = "schic_studio", OWNER = "schic_studio_compte", SESSION = "sgp_session";
  var FORUM = "sb-ouwzbqmmtbxqtffghncg-auth-token";

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) {
    try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {}
  }
  function parse(s) { try { return JSON.parse(s); } catch (e) { return null; } }

  /* contenu lisible du jeton : identifiant, email, date de fin */
  function claims(token) {
    try {
      var p = String(token).split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
      while (p.length % 4) p += "=";
      return JSON.parse(decodeURIComponent(escape(atob(p)))) || {};
    } catch (e) { return {}; }
  }
  function currentUser() {
    var m = /^#h=([^.]+\.[^.]+\.[^.]+)\.(.+)$/.exec(location.hash);
    if (m) return claims(decodeURIComponent(m[1])).sub || null;
    var s = parse(get(SESSION));
    return (s && s.access_token && claims(s.access_token).sub) || null;
  }

  function attach(uid) {
    if (!uid) return;
    var owner = get(OWNER), raw = get(STATE), st = parse(raw);
    if (owner === uid) return;
    if (raw && (owner || (st && st.courses))) {
      /* données d'un autre compte, ou d'avant ce correctif (propriétaire
         inconnu) : de côté, jamais mélangées */
      set(STATE + ":" + (owner || "avant"), raw);
      var mine = get(STATE + ":" + uid);
      set(STATE, mine || JSON.stringify(st && st.lang ? { lang: st.lang } : {}));
      if (mine) set(STATE + ":" + uid, null);
    }
    /* sinon : diagnostic fait sans compte dans le Studio gratuit, on le garde,
       sauf s'il est vide et qu'elle a deja des donnees rangees ici */
    else if (get(STATE + ":" + uid) && !(st && st.profile && Object.keys(st.profile).length)) {
      set(STATE, get(STATE + ":" + uid)); set(STATE + ":" + uid, null);
    }
    set(OWNER, uid);
  }
  attach(currentUser());

  window.SGStudioAccount = {
    claims: claims,
    owner: function () { return get(OWNER); },
    clearState: function () { set(STATE, null); set(OWNER, null); },
    clearForum: function () { set(FORUM, null); },
    /* jeton renouvele ici : le forum doit recevoir le neuf */
    mirrorForum: function (s) {
      var f = parse(get(FORUM));
      if (!f || !f.user || f.user.id !== s.user.id) return;
      f.access_token = s.access_token; f.refresh_token = s.refresh_token;
      f.expires_at = Math.floor(s.expires_at / 1000);
      set(FORUM, JSON.stringify(f));
    }
  };
})();
