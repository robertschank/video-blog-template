/* Two small features: the tag filter on the home page, and click-to-load video players. */
(function () {
  "use strict";

  /* Tags are sorted A to Z, then given the seven soft rainbow colors (red, orange, yellow, green, blue, indigo, violet), looping. */
  var allTags = [];
  try { allTags = JSON.parse(document.body.getAttribute("data-tags") || "[]"); } catch (e) {}
  allTags.sort(function (x, y) { return x.localeCompare(y); });
  function tagColor(text) {
    var i = allTags.indexOf(text);
    return String(i < 0 ? 0 : i % 7);
  }
  Array.prototype.forEach.call(document.querySelectorAll(".tag-link"), function (a) {
    a.setAttribute("data-c", tagColor(a.textContent.trim()));
  });

  /* "show email" buttons: the address is put together only when someone clicks. */
  Array.prototype.forEach.call(document.querySelectorAll(".reveal-email"), function (b) {
    b.addEventListener("click", function () {
      var addr = b.getAttribute("data-user") + "@" + b.getAttribute("data-domain");
      var a = document.createElement("a");
      a.href = "mailto:" + addr;
      a.textContent = addr;
      b.parentNode.replaceChild(a, b);
    });
  });

  /* ---------- Tag filter, sorting, pinned ---------- */
  var root = document.querySelector("[data-videos]");
  if (root) {
    var ROUGH = root.getAttribute("data-rough-tag");
    var ROUGH_LABEL = root.getAttribute("data-rough-label");
    var tagsEl = document.getElementById("tags");
    var filterbar = document.getElementById("filterbar");
    var toolbar = document.getElementById("toolbar");
    var grid = document.getElementById("grid");
    var head = document.getElementById("head");
    var sortEl = document.getElementById("sort");
    var note = document.getElementById("note");
    var emptyEl = document.getElementById("empty");
    var order = "newest";

    var posts = [].slice.call(grid.querySelectorAll(".card")).map(function (el, i) {
      var tags = [];
      try { tags = JSON.parse(el.getAttribute("data-tags") || "[]"); } catch (e) {}
      return {
        el: el,
        i: i,
        tags: tags,
        date: el.getAttribute("data-date") || "",
        pinned: el.getAttribute("data-pinned") === "true",
        pin: el.querySelector(".pin"),
        metaTags: el.querySelector(".meta-tags"),
        rough: tags.indexOf(ROUGH) >= 0
      };
    });

    var tagList = [];
    var hasRough = false;
    posts.forEach(function (p) {
      if (p.rough) hasRough = true;
      p.tags.forEach(function (t) {
        if (t !== ROUGH && tagList.indexOf(t) < 0) tagList.push(t);
      });
    });
    tagList.sort(function (a, b) { return a.localeCompare(b); });

    var selected = function () {
      var h = location.hash.slice(1);
      try { h = decodeURIComponent(h); } catch (e) {}
      if (h === ROUGH && hasRough) return h;
      return tagList.indexOf(h) >= 0 ? h : "";
    };

    var byDate = function (a, b) {
      if (order === "oldest") return a.date.localeCompare(b.date) || b.i - a.i;
      return b.date.localeCompare(a.date) || a.i - b.i;
    };

    var render = function () {
      var sel = selected();

      tagsEl.innerHTML = "";
      [""].concat(tagList, hasRough ? [ROUGH] : []).forEach(function (x) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tag" + (x === ROUGH ? " rough" : "");
        b.textContent = x === ROUGH ? ROUGH_LABEL : (x || "All tags");
        b.setAttribute("aria-pressed", String(x === sel));
        if (x && x !== ROUGH) { b.setAttribute("data-c", tagColor(x)); }
        b.onclick = function () {
          if (x) {
            location.hash = encodeURIComponent(x);
          } else {
            history.pushState(null, "", location.pathname + location.search);
            render();
          }
        };
        tagsEl.appendChild(b);
      });

      var shown = posts.filter(function (p) {
        if (sel === ROUGH) return p.rough;
        return !p.rough && (!sel || p.tags.indexOf(sel) >= 0);
      }).sort(byDate);

      if (!sel) {
        shown = shown.filter(function (p) { return p.pinned; })
          .concat(shown.filter(function (p) { return !p.pinned; }));
      }

      posts.forEach(function (p) { p.el.hidden = true; });
      shown.forEach(function (p) {
        p.el.hidden = false;
        grid.appendChild(p.el);
        if (p.pin) p.pin.hidden = !!sel;
        if (p.metaTags) p.metaTags.hidden = !!sel;
      });

      grid.className = "grid" + (sel ? " list" : "");
      var n = shown.length + (shown.length === 1 ? " video" : " videos");
      head.textContent = sel ? (sel === ROUGH ? ROUGH_LABEL : "Tag: " + sel) + ", " + n : "";
      toolbar.hidden = !sel;
      note.hidden = sel !== ROUGH;
      emptyEl.hidden = shown.length > 0;
    };

    sortEl.onchange = function () { order = sortEl.value; render(); };
    window.addEventListener("hashchange", render);
    filterbar.hidden = false;
    render();
  }

  /* ---------- Click to load the video ---------- */
  document.addEventListener("click", function (e) {
    var link = e.target.closest ? e.target.closest(".player-link") : null;
    if (!link) return;
    var box = link.parentNode;
    var src = box.getAttribute("data-embed");
    if (!src) return;
    e.preventDefault();
    var frame = document.createElement("iframe");
    frame.src = src;
    frame.title = box.getAttribute("data-title") || "Video";
    frame.allow = "autoplay; fullscreen; picture-in-picture";
    frame.allowFullscreen = true;
    box.innerHTML = "";
    box.appendChild(frame);
  });

  /* ---------- Pop-up player on the home page ---------- */
  var modal = null, lastFocus = null;
  function closeModal() {
    if (!modal) return;
    document.removeEventListener("keydown", modalKeys, true);
    modal.parentNode.removeChild(modal);
    modal = null;
    document.documentElement.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function modalKeys(e) {
    if (e.key === "Escape") { e.preventDefault(); closeModal(); return; }
    if (e.key !== "Tab" || !modal) return;
    var items = modal.querySelectorAll("button, a[href]");
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function openModal(card) {
    closeModal();
    lastFocus = card;
    var title = card.getAttribute("data-title") || "Video";
    modal = document.createElement("div");
    modal.className = "modal";
    modal.innerHTML =
      '<div class="modal-panel" role="dialog" aria-modal="true" aria-label="">' +
      '<button type="button" class="modal-close" aria-label="Close video">&times;</button>' +
      '<div class="modal-frame"></div>' +
      '<div class="modal-bar"><span class="modal-title"></span><a class="modal-link">Open page</a></div></div>';
    var panel = modal.firstChild;
    panel.setAttribute("aria-label", title);
    modal.querySelector(".modal-title").textContent = title;
    modal.querySelector(".modal-link").href = card.href;
    var frame = document.createElement("iframe");
    frame.src = card.getAttribute("data-embed");
    frame.title = title;
    frame.allow = "autoplay; fullscreen; picture-in-picture";
    frame.allowFullscreen = true;
    modal.querySelector(".modal-frame").appendChild(frame);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    modal.querySelector(".modal-close").addEventListener("click", closeModal);
    document.body.appendChild(modal);
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", modalKeys, true);
    modal.querySelector(".modal-close").focus();
  }
  document.addEventListener("click", function (e) {
    var card = e.target.closest ? e.target.closest("a.card[data-embed]") : null;
    if (!card || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openModal(card);
  });

  /* ---------- Email list: send the signup in the background and thank the visitor on the page ---------- */
  var elForm = document.querySelector("#email-list form");
  if (elForm && window.fetch && window.URLSearchParams && window.FormData) {
    elForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var btn = elForm.querySelector("button");
      if (btn) btn.disabled = true;
      fetch(elForm.action, {
        method: "POST",
        mode: "no-cors", /* we cannot read the reply, only whether the request went out */
        body: new URLSearchParams(new FormData(elForm))
      }).then(function () {
        var msg = document.createElement("p");
        msg.className = "email-thanks";
        msg.setAttribute("role", "status");
        msg.textContent = elForm.getAttribute("data-thanks") || "Thanks! Check your inbox.";
        elForm.parentNode.replaceChild(msg, elForm);
      }).catch(function () {
        /* offline or blocked: fall back to a normal submit in a new tab */
        if (btn) btn.disabled = false;
        elForm.submit();
      });
    });
  }

  /* ---------- Ko-fi button: swap in Ko-fi's own button once their script loads ---------- */
  var kofis = document.querySelectorAll(".kofi");
  if (kofis.length) {
    var script = document.createElement("script");
    script.src = "https://ko-fi.com/widgets/widget_2.js";
    script.async = true;
    script.onload = function () {
      try {
        var first = kofis[0];
        window.kofiwidget2.init(
          first.getAttribute("data-text"),
          first.getAttribute("data-color"),
          first.getAttribute("data-page")
        );
        var html = window.kofiwidget2.getHTML();
        [].forEach.call(kofis, function (el) { el.innerHTML = html; });
      } catch (e) { /* keep the plain link */ }
    };
    document.head.appendChild(script);
  }
})();
