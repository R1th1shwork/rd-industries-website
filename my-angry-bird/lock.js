/* ================================================================
   Midnight lock — the whole page stays locked until 00:00 on
   1 January 2027. There is no code and no key. It opens by itself
   when the countdown reaches zero. She sees it only at the start
   of 2027, just as you wanted. ♥
   ================================================================ */
(function () {
  var LOCK_UNTIL = new Date(2027, 0, 1, 0, 0, 0); // 1 January 2027, 12:00 am (local time)

  if (new Date() >= LOCK_UNTIL) return; // 2027 has started — page is open

  document.documentElement.classList.add("locked");

  function build() {
    var wrap = document.createElement("div");
    wrap.className = "lock-screen";
    wrap.id = "lockScreen";
    wrap.innerHTML =
      '<div class="lock-box">' +
        '<p class="pill">🔒 locked with love</p>' +
        '<h2>Not yet, my angry bird…</h2>' +
        '<p class="lock-text">This page is locked until midnight. I wanted your first look at it to start the new year. ♥</p>' +
        '<div class="cd lock-cd">' +
          '<div class="cd-box"><b id="lkH">00</b><span>hours</span></div>' +
          '<div class="cd-box"><b id="lkM">00</b><span>mins</span></div>' +
          '<div class="cd-box"><b id="lkS">00</b><span>secs</span></div>' +
        '</div>' +
        '<p class="lock-from">from your Rithu baby ♥</p>' +
        '<p class="hint">opens by itself at 00:00 on 1 January 2027</p>' +
      '</div>';
    document.body.appendChild(wrap);

    var hEl = wrap.querySelector("#lkH");
    var mEl = wrap.querySelector("#lkM");
    var sEl = wrap.querySelector("#lkS");

    function unlock() {
      clearInterval(timer);
      document.documentElement.classList.remove("locked");
      wrap.classList.add("lock-out");
      setTimeout(function () { wrap.remove(); }, 600);
      burst();
    }

    function tick() {
      var diff = LOCK_UNTIL.getTime() - Date.now();
      if (diff <= 0) { unlock(); return; }
      var h = Math.floor(diff / 3600000);
      var m = Math.floor((diff % 3600000) / 60000);
      var s = Math.floor((diff % 60000) / 1000);
      hEl.textContent = String(h).padStart(2, "0");
      mEl.textContent = String(m).padStart(2, "0");
      sEl.textContent = String(s).padStart(2, "0");
    }
    tick();
    var timer = setInterval(tick, 1000);

    // hearts when the clock hits midnight
    function burst() {
      for (var i = 0; i < 24; i++) {
        (function () {
          var h = document.createElement("span");
          h.className = "confetti";
          h.textContent = Math.random() < 0.5 ? "♥" : "💗";
          var ang = Math.random() * Math.PI * 2;
          var dist = 70 + Math.random() * 200;
          h.style.left = innerWidth / 2 + "px";
          h.style.top = innerHeight / 2 + "px";
          h.style.setProperty("--dx", Math.cos(ang) * dist + "px");
          h.style.setProperty("--dy", Math.sin(ang) * dist - 40 + "px");
          h.style.setProperty("--rot", Math.random() * 360 - 180 + "deg");
          h.style.fontSize = 12 + Math.random() * 18 + "px";
          document.body.appendChild(h);
          setTimeout(function () { h.remove(); }, 1000);
        })();
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
