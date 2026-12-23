/* SCHICGIRL — Le Studio Premium : accès par COMPTE (email + mot de passe),
   le MÊME compte que le forum (schicgirl.me/forum) — même projet Supabase.

   Remplace l'ancien système de code partagé. Un code partagé ne peut jamais
   distinguer deux personnes qui l'utilisent : impossible de savoir qui paie
   vraiment, et impossible d'empêcher qu'il circule. Un compte individuel
   règle ça structurellement — chaque connexion est une vraie personne.

   L'accès (Studio ET forum) est décidé par la même colonne
   profiles.access_until, via has_forum_access() côté base. Toi, tu ouvres
   30 jours à chaque paiement Selar (voir le doc "le-cercle-selar-setup.md") —
   la même commande vaut pour les deux.

   Chargé APRÈS studio.page.js et studio-premium.page.js. */
(function () {
  var SB_URL = "https://ouwzbqmmtbxqtffghncg.supabase.co";
  var SB_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im91d3picW1tdGJ4cXRmZmdobmNnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEwOTU4NDMsImV4cCI6MjA5NjY3MTg0M30.UuRoYPPDL18-J9WyFK5kpFhRguq_9aDeacXDRhdkmD8";
  var SESSION_KEY = "sgp_session";
  var session = null;
  try {
    session = JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch (e) {}
  var tab = "login";

  function normEmail(e) {
    return String(e || "").trim().toLowerCase();
  }
  var ACC = window.SGStudioAccount;
  /* « user » et « expires_at » servent aussi a la page Mon compte, qui
     partage cette session. */
  function saveSession(s) {
    var c = ACC.claims(s.access_token);
    if (!s.user) s.user = { id: c.sub, email: c.email || s.email };
    if (!s.email) s.email = c.email || "";
    if (c.exp) s.expires_at = c.exp * 1000;
    session = s;
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    } catch (e) {}
  }
  function clearSession() {
    session = null;
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  function updateForumLink() {
    var a = document.querySelector(".sgp-forum-link");
    if (!a) return;
    a.href = "https://schicgirl.me/forum/";
  }

  /* ── appels bruts à l'API Auth de Supabase (pas besoin du SDK complet) ── */
  function authCall(path, body) {
    return fetch(SB_URL + "/auth/v1/" + path, {
      method: "POST",
      headers: { apikey: SB_KEY, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) throw new Error(j.error_description || j.msg || j.error || "Erreur (" + r.status + ")");
        return j;
      });
    });
  }
  function signUp(email, password) {
    return authCall("signup", { email: email, password: password });
  }
  function signIn(email, password) {
    return authCall("token?grant_type=password", { email: email, password: password });
  }

  /* ── appel RPC authentifié : apikey = clé publique, Authorization = le vrai
     jeton de LA PERSONNE connectée (auth.uid() en depend côté base) ── */
  /* Le jeton ne vit qu'une heure : on le renouvelle au lieu de deconnecter
     une abonnee qui revient. */
  var refreshing = null;
  function fresh() {
    var exp = session && session.access_token && ACC.claims(session.access_token).exp;
    if (!exp || Date.now() < exp * 1000 - 60000 || !session.refresh_token) return Promise.resolve();
    if (!refreshing) {
      var body = JSON.stringify({ refresh_token: session.refresh_token });
      refreshing = fetch(SB_URL + "/auth/v1/token?grant_type=refresh_token", {
        method: "POST", headers: { apikey: SB_KEY, "Content-Type": "application/json" }, body: body,
      }).then(function (r) {
        return r.json().then(function (j) {
          if (!r.ok) { var e = new Error("session expiree"); e.auth = r.status < 500; throw e; }
          saveSession(j);
          ACC.mirrorForum(session);
        });
      }).then(function () { refreshing = null; }, function (e) { refreshing = null; throw e; });
    }
    return refreshing;
  }
  function api(path, opts) {
    if (!session || !session.access_token) return Promise.reject(new Error("non connectee"));
    return fresh().then(function () {
      return fetch(SB_URL + "/rest/v1/" + path, {
        method: opts.method,
        headers: {
          apikey: SB_KEY,
          Authorization: "Bearer " + session.access_token,
          "Content-Type": "application/json",
        },
        body: opts.body,
      });
    }).then(function (r) {
      if (r.status === 401) { var e = new Error("session refusee"); e.auth = true; throw e; }
      if (!r.ok) return r.text().then(function (t) { throw new Error(t.slice(0, 200)); });
      return r.status === 204 ? null : r.json();
    });
  }
  function rpc(name, args) {
    return api("rpc/" + name, { method: "POST", body: JSON.stringify(args || {}) });
  }

  /* Le prenom vient du profil, sauf si elle en a choisi un autre ici.
     « New Member » est la valeur par defaut d'un compte neuf. */
  function syncName() {
    return api("profiles?select=first_name,last_name&id=eq." + encodeURIComponent(session.user.id), { method: "GET" })
      .then(function (rows) {
        var p = (rows && rows[0]) || {}, n = (p.first_name || "").trim();
        if (n === "New" && p.last_name === "Member") n = "";
        var cur = S.profile.name || "";
        if (!cur || cur.indexOf("@") >= 0 || cur === S.nameAuto) {
          if (cur !== n || S.nameAuto !== n) { S.profile.name = n; S.nameAuto = n; sv(); }
        }
      }).catch(function () {});
  }

  /* ── qui est connectee, et comment sortir ── */
  function showAccount() {
    var foot = document.querySelector(".sb-foot"), tb = document.getElementById("tb");
    if (foot && !document.getElementById("sgpAccount")) {
      var d = document.createElement("div");
      d.className = "sgp-account"; d.id = "sgpAccount";
      var who = document.createElement("span"); who.textContent = session.email || (session.user && session.user.email) || "";
      var out = document.createElement("button"); out.type = "button";
      out.textContent = "Se déconnecter · Sign out"; out.onclick = logout;
      d.appendChild(who); d.appendChild(out);
      foot.insertBefore(d, foot.querySelector(".lang"));
    }
    if (tb && !document.getElementById("sgpOutTop")) {
      var b = document.createElement("button");
      b.id = "sgpOutTop"; b.type = "button"; b.className = "sgp-out-top";
      b.textContent = "Déconnexion · Sign out"; b.onclick = logout;
      tb.appendChild(b);
    }
  }
  function logout() {
    if (syncTimer) clearTimeout(syncTimer);
    /* on enregistre sa progression avant de sortir ; si ca echoue, on la
       laisse ici, rattachee a son compte */
    rpc("studio_push", { p_state: S }).then(function () { ACC.clearState(); }, function () {})
      .then(function () {
        syncDirty = false;
        ACC.clearForum(); clearSession(); location.reload();
      });
  }
  function openStudio() {
    pullRemote(function () {
      syncName().then(function () {
        hideLock();
        updateForumLink();
        showAccount();
        var hh = (location.hash || "#home").slice(1);
        go(IDS.indexOf(hh) >= 0 ? hh : "home");
      });
    });
  }
  /* Elle a change de compte (ou s'est deconnectee) dans un autre onglet. */
  window.addEventListener("storage", function (e) {
    if (e.key !== SESSION_KEY) return;
    var s = null; try { s = JSON.parse(e.newValue); } catch (err) {}
    var a = session && session.user && session.user.id;
    var b = s && s.access_token && ACC.claims(s.access_token).sub;
    if ((a || null) !== (b || null)) location.reload();
    else if (s) session = s;
  });

  /* ── écran de connexion / création de compte ── */
  function lockHTML() {
    return (
      '<div class="sgp-lock" id="sgpLock"><div class="sgp-card">' +
      '<div class="sgp-logo"></div>' +
      "<h1>Le Studio Premium</h1>" +
      '<div class="sgp-tabs">' +
      '<button class="sgp-tab on" id="sgpTabLogin">Se Connecter · Sign In</button>' +
      '<button class="sgp-tab" id="sgpTabRegister">Créer un Compte · Create Account</button>' +
      "</div>" +
      '<p class="sgp-sub">Le même compte que ton forum privé (schicgirl.me/forum).<br/>' +
      '<span class="sgp-en">The same account as your private forum (schicgirl.me/forum).</span></p>' +
      '<input type="email" id="sgpEmail" placeholder="ton@email.com" autocomplete="email"/>' +
      '<input type="password" id="sgpPassword" placeholder="Mot de passe · Password" autocomplete="current-password"/>' +
      '<button class="sgp-btn" id="sgpGo">Entrer · Enter →</button>' +
      '<p class="sgp-err" id="sgpErr"></p>' +
      '<p class="sgp-help"><a href="mon-compte.html">Mot de passe oublié ? · Forgot password?</a></p>' +
      '<p class="sgp-help">Pas encore abonnée ? <a href="mon-compte.html">7 jours d\'essai gratuit · 7-day free trial</a><br/>' +
      '<a href="https://schicgirl.me/fr/le-cercle/">Voir Le Cercle · See The Circle</a><br/>' +
      "Un souci ? Écris-moi sur <a href=\"https://facebook.com/schicgirl\">Facebook</a> 💛</p>" +
      "</div></div>"
    );
  }
  function showLock() {
    if (document.getElementById("sgpLock")) return;
    var d = document.createElement("div");
    d.innerHTML = lockHTML();
    document.body.appendChild(d.firstChild);
    document.getElementById("sgpTabLogin").addEventListener("click", function () { setTab("login"); });
    document.getElementById("sgpTabRegister").addEventListener("click", function () { setTab("register"); });
    document.getElementById("sgpGo").addEventListener("click", trySubmit);
    document.getElementById("sgpPassword").addEventListener("keydown", function (e) {
      if (e.key === "Enter") trySubmit();
    });
  }
  function setTab(t) {
    tab = t;
    document.getElementById("sgpTabLogin").classList.toggle("on", t === "login");
    document.getElementById("sgpTabRegister").classList.toggle("on", t === "register");
    document.getElementById("sgpGo").textContent =
      t === "login" ? "Entrer · Enter →" : "Créer mon compte · Create my account →";
    document.getElementById("sgpErr").textContent = "";
  }
  function hideLock() {
    var el = document.getElementById("sgpLock");
    if (el) el.parentNode.removeChild(el);
  }
  function authMsg(e) {
    var m = String((e && e.message) || e);
    if (/invalid login/i.test(m)) return "Email ou mot de passe incorrect · Wrong email or password";
    if (/already (registered|exists)/i.test(m)) return "Ce compte existe déjà : clique sur « Se Connecter » · This account already exists: use Sign In";
    if (/rate|too many/i.test(m)) return "Trop d'essais. Attends quelques minutes · Too many tries. Wait a few minutes";
    if (/failed to fetch|network/i.test(m)) return "Pas de connexion internet · No internet connection";
    return m.slice(0, 140);
  }
  function trySubmit() {
    var email = normEmail(document.getElementById("sgpEmail").value),
      password = document.getElementById("sgpPassword").value,
      err = document.getElementById("sgpErr"),
      btn = document.getElementById("sgpGo");
    if (!email || email.indexOf("@") < 0) {
      err.textContent = "Entre un email valide · Enter a valid email";
      return;
    }
    if (!password || password.length < 6) {
      err.textContent = "Mot de passe : 6 caractères minimum · Password: 6 characters minimum";
      return;
    }
    err.textContent = "";
    var was = btn.textContent;
    btn.textContent = "…";
    var op = tab === "login" ? signIn(email, password) : signUp(email, password);
    op.then(function (data) {
      if (!data.access_token) {
        // inscription sans confirmation email desactivee cote Supabase =
        // access_token revient directement ; sinon, lui dire de se reconnecter
        err.textContent = "Compte créé — connecte-toi maintenant · Account created — sign in now";
        setTab("login");
        btn.textContent = was;
        return;
      }
      ACC.clearForum();          // le forum ne doit pas rester sur l'ancien compte
      saveSession({ access_token: data.access_token, refresh_token: data.refresh_token, email: email });
      afterLogin();
    }).catch(function (e) {
      err.textContent = authMsg(e);
      btn.textContent = was;
    });
  }

  /* ── une fois connectée : verifier l'abonnement, puis ouvrir ou refuser ── */
  var MSG_NON = "Ce compte n'a pas (ou plus) d'abonnement actif au Cercle · This account has no active Circle subscription";
  var MSG_ERR = "Erreur de vérification. Vérifie ta connexion et réessaie · Verification error, try again";
  function refuse(text, forget) {
    /* Pas abonnee ou reseau coupe : on ferme le Studio sans la deconnecter du
       reste du site. Session vraiment morte : on l'oublie. */
    if (forget) clearSession(); else session = null;
    showLock();
    document.getElementById("sgpErr").textContent = text;
    setLabel();
  }
  function setLabel() {
    document.getElementById("sgpGo").textContent =
      tab === "login" ? "Entrer · Enter →" : "Créer mon compte · Create my account →";
  }
  function afterLogin() {
    rpc("has_forum_access").then(function (ok) {
      if (ok !== true) return refuse(MSG_NON);
      /* donnees locales d'un autre compte : studio-account.js les range au
         rechargement, avant que le Studio ne les lise */
      if (ACC.owner() !== session.user.id) { location.reload(); return; }
      openStudio();
    }).catch(function (e) {
      console.warn("[SGP] has_forum_access:", e);
      refuse(MSG_ERR, e && e.auth);
    });
  }

  /* ── synchronisation cloud : la progression vit dans profiles.studio_state,
     lue/ecrite par studio_pull()/studio_push() — plus d'email+code a fournir,
     auth.uid() suffit puisque le jeton identifie deja la bonne personne ── */
  function mergeRemote(remote) {
    if (!remote || typeof remote !== "object") return;
    S.courses = S.courses || {};
    remote.courses = remote.courses || {};
    for (var cid in remote.courses) {
      S.courses[cid] = S.courses[cid] || {};
      for (var mid in remote.courses[cid]) {
        if (remote.courses[cid][mid]) S.courses[cid][mid] = true;
      }
    }
    S.done = S.done || {};
    for (var k in remote.done || {}) {
      if (remote.done[k]) S.done[k] = true;
    }
    if ((!S.goals || !S.goals.length) && remote.goals && remote.goals.length) S.goals = remote.goals;
    ["profile", "tables", "checks"].forEach(function (key) {
      var loc = S[key] || {}, rem = remote[key] || {};
      for (var kk in rem) {
        if (loc[kk] === undefined || loc[kk] === null || loc[kk] === "") loc[kk] = rem[kk];
      }
      S[key] = loc;
    });
    /* la serie continue seulement si l'autre appareil a ete ouvert aujourd'hui ou hier */
    var gap = Math.round((new Date(new Date().toDateString()) - new Date(remote.lastDay)) / 864e5);
    if (remote.streak && (gap === 0 || gap === 1)) S.streak = Math.max(S.streak || 0, remote.streak + gap);
    if (remote.lastWash && (!S.lastWash || new Date(remote.lastWash) > new Date(S.lastWash))) S.lastWash = remote.lastWash;
    sv();
  }
  function pullRemote(done) {
    if (!session) return done && done();
    rpc("studio_pull")
      .then(function (state) {
        if (state && typeof state === "object") mergeRemote(state);
      })
      .catch(function (e) {
        console.warn("[SGP sync] pull error:", e && e.message);
      })
      .then(function () {
        done && done();
      });
  }
  var syncTimer = null, syncDirty = false;
  function pushRemote() {
    if (!session) return;
    syncDirty = false;
    rpc("studio_push", { p_state: S }).catch(function (e) {
      syncDirty = true;
      console.warn("[SGP sync] push error:", e && e.message);
    });
  }
  function scheduleSync() {
    syncDirty = true;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(pushRemote, 2000);
  }
  var _sv = sv;
  sv = function () {
    _sv();
    scheduleSync();
  };
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && syncDirty) pushRemote();
  });

  /* ── démarrage : session existante -> verifier qu'elle est toujours valide ── */
  if (session && session.access_token) {
    if (!session.user) saveSession(session);
    rpc("has_forum_access")
      .then(function (ok) { if (ok !== true) refuse(MSG_NON); else openStudio(); })
      .catch(function (e) { refuse(e && e.auth ? "" : MSG_ERR, e && e.auth); });
  } else {
    showLock();
  }
  window.sgpLogout = logout;
})();
