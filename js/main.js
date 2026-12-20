// Monkey Revolutions 공식 사이트의 동작. 내용은 data.js (window.SITE) 에 있다.
(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (id) { return document.getElementById(id); };
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    for (var key in attrs || {}) {
      if (key === "class") node.className = attrs[key];
      else if (key === "style") node.style.cssText = attrs[key];
      else node.setAttribute(key, attrs[key]);
    }
    if (text != null) node.textContent = text;
    return node;
  }

  // 그림을 바꿀 때: 흐려졌다가 새 그림이 다 받아진 뒤에 나타난다
  function swap(img, src, alt) {
    if (img.getAttribute("src") === src) return;
    if (!img.getAttribute("src")) { img.src = src; img.alt = alt; return; }
    img.classList.add("is-out");
    var next = new Image();
    var done = false;
    var show = function () {
      if (done) return;
      done = true;
      img.src = src;
      img.alt = alt;
      requestAnimationFrame(function () { img.classList.remove("is-out"); });
    };
    next.onload = show;
    next.onerror = show;
    next.src = src;
    setTimeout(show, 900);
  }

  // 여러 개 가운데 하나를 고르는 줄 (탭). 좌우 화살표 키로도 옮긴다.
  function choose(buttons, index, attr) {
    buttons.forEach(function (button, i) {
      button.setAttribute(attr, i === index ? "true" : "false");
      if (attr === "aria-selected") button.tabIndex = i === index ? 0 : -1;
    });
  }
  function arrows(box, buttons, pick) {
    box.addEventListener("keydown", function (event) {
      var step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
      if (!step) return;
      var at = buttons.indexOf(document.activeElement);
      if (at < 0) return;
      event.preventDefault();
      var to = (at + step + buttons.length) % buttons.length;
      buttons[to].focus();
      pick(to);
    });
  }

  // ---------- 머리 줄 ----------
  var header = $("header");
  var nav = $("nav");
  var burger = $("burger");
  function solid() { header.classList.toggle("is-solid", window.scrollY > 40); }
  solid();
  window.addEventListener("scroll", solid, { passive: true });
  function menu(open) {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }
  burger.addEventListener("click", function () { menu(!nav.classList.contains("is-open")); });
  nav.addEventListener("click", function (event) { if (event.target.tagName === "A") menu(false); });
  document.addEventListener("keydown", function (event) { if (event.key === "Escape") menu(false); });

  // 지금 보고 있는 구역의 메뉴를 밝힌다
  var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) { link.classList.toggle("is-here", link.getAttribute("href") === "#" + entry.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (section) { spy.observe(section); });
  }

  // ---------- 받기 버튼 ----------
  document.querySelectorAll("[data-download]").forEach(function (button) {
    if (S.downloadUrl) {
      button.href = S.downloadUrl;
      button.textContent = S.downloadLabel;
    } else if (button.hasAttribute("data-main")) {
      button.textContent = S.comingLabel;
      button.classList.add("is-off");
      button.setAttribute("aria-disabled", "true");
      button.addEventListener("click", function (event) { event.preventDefault(); });
    }
  });

  // ---------- 첫 화면: 마우스를 따라 조금 움직이고, 잎이 떨어진다 ----------
  var hero = $("top");
  if (!still && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var aim = { x: 0, y: 0 }, now = { x: 0, y: 0 }, running = false;
    var glide = function () {
      now.x += (aim.x - now.x) * 0.06;
      now.y += (aim.y - now.y) * 0.06;
      hero.style.setProperty("--mx", now.x.toFixed(3));
      hero.style.setProperty("--my", now.y.toFixed(3));
      if (Math.abs(aim.x - now.x) + Math.abs(aim.y - now.y) > 0.002) requestAnimationFrame(glide);
      else running = false;
    };
    hero.addEventListener("pointermove", function (event) {
      var box = hero.getBoundingClientRect();
      aim.x = (event.clientX - box.left) / box.width * 2 - 1;
      aim.y = (event.clientY - box.top) / box.height * 2 - 1;
      if (!running) { running = true; requestAnimationFrame(glide); }
    });
  }
  if (!still) {
    var leaves = $("leaves");
    for (var i = 0; i < 14; i++) {
      var leaf = el("span", { class: "leaf" });
      var size = 9 + Math.random() * 12;
      leaf.style.left = (Math.random() * 100).toFixed(1) + "%";
      leaf.style.width = leaf.style.height = size.toFixed(0) + "px";
      leaf.style.animationDuration = (11 + Math.random() * 12).toFixed(1) + "s";
      leaf.style.animationDelay = (-Math.random() * 20).toFixed(1) + "s";
      leaf.style.setProperty("--drift", ((Math.random() - 0.5) * 320).toFixed(0) + "px");
      leaf.style.setProperty("--spin", (240 + Math.random() * 520).toFixed(0) + "deg");
      leaves.appendChild(leaf);
    }
  }

  // ---------- 맵 ----------
  (function () {
    var tabs = $("mapTabs"), img = $("mapImg"), thumbs = $("mapThumbs");
    var buttons = S.maps.map(function (map) {
      var button = el("button", { class: "tab", role: "tab", type: "button" }, map.name);
      button.appendChild(el("small", null, map.players));
      tabs.appendChild(button);
      return button;
    });
    function shot(map, index) {
      var pick = map.shots[index];
      swap(img, "img/map/" + pick.file + ".webp", map.name + " — " + pick.label);
      $("mapCap").textContent = pick.label;
      Array.prototype.forEach.call(thumbs.children, function (thumb, i) { thumb.setAttribute("aria-pressed", i === index ? "true" : "false"); });
    }
    function show(index) {
      var map = S.maps[index];
      choose(buttons, index, "aria-selected");
      $("mapMode").textContent = map.mode;
      $("mapName").textContent = map.name;
      $("mapEn").textContent = map.en;
      $("mapPlayers").textContent = map.players;
      $("mapSize").textContent = map.size;
      $("mapText").textContent = map.text;
      var spots = $("mapSpots");
      spots.textContent = "";
      map.spots.forEach(function (spot) { spots.appendChild(el("li", null, spot)); });
      thumbs.textContent = "";
      map.shots.forEach(function (pick, i) {
        var thumb = el("button", { class: "thumb", type: "button", "aria-label": pick.label, title: pick.label });
        thumb.appendChild(el("img", { src: "img/map/" + pick.file + ".webp", alt: "", loading: "lazy", width: "320", height: "180" }));
        thumb.addEventListener("click", function () { shot(map, i); });
        thumbs.appendChild(thumb);
      });
      shot(map, 0);
    }
    buttons.forEach(function (button, i) { button.addEventListener("click", function () { show(i); }); });
    arrows(tabs, buttons, show);
    show(0);
  })();

  // ---------- 소식 ----------
  (function () {
    var feed = $("feed");
    S.news.forEach(function (item) {
      var li = el("li", { class: "reveal" });
      li.appendChild(el("time", { datetime: item.date.replace(/\./g, "-") }, item.date));
      li.appendChild(el("em", null, item.tag));
      var body = el("div");
      body.appendChild(el("h3", null, item.title));
      body.appendChild(el("p", null, item.text));
      li.appendChild(body);
      feed.appendChild(li);
    });
  })();

  // ---------- 화면에 들어올 때 나타나기 ----------
  var hidden = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (still || !("IntersectionObserver" in window)) {
    hidden.forEach(function (node) { node.classList.add("is-in"); });
  } else {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        seen.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    hidden.forEach(function (node) {
      // 나란히 놓인 것들은 차례로 나타난다
      var mates = node.parentElement ? Array.prototype.filter.call(node.parentElement.children, function (child) { return child.classList.contains("reveal"); }) : [];
      var order = mates.indexOf(node);
      if (order > 0 && mates.length <= 6) node.style.setProperty("--d", (order * 0.09).toFixed(2) + "s");
      seen.observe(node);
    });
  }
})();
