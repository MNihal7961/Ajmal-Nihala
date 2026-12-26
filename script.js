(function(){
  var C = window.INVITE, $ = function(id){ return document.getElementById(id); };
  var start = new Date(C.start), end = new Date(C.end);

  /* ---------- helpers ---------- */
  function lines(el, arr){                        /* array of strings -> text with <br> */
    el.textContent = "";
    [].concat(arr).forEach(function(t, i){
      if(i) el.appendChild(document.createElement("br"));
      el.appendChild(document.createTextNode(t));
    });
  }
  function parts(d, opts){                        /* date parts in the wedding's time zone */
    var o = {}; opts.timeZone = C.timeZone;
    new Intl.DateTimeFormat("en-GB", opts).formatToParts(d).forEach(function(p){ o[p.type] = p.value; });
    return o;
  }
  function clock(d, short){                       /* "11:00 AM" or "11 AM" */
    var p = new Intl.DateTimeFormat("en-US", {hour:"numeric", minute:"2-digit", hour12:true, timeZone:C.timeZone}).format(d);
    return short ? p.replace(":00", "") : p;
  }
  var dp = parts(start, {weekday:"long", day:"2-digit", month:"long", year:"numeric"});
  var dm = parts(start, {day:"numeric", month:"numeric", year:"numeric"});
  var dash = " \u2013 ";

  /* ---------- names ---------- */
  var names = C.groom + " & " + C.bride;
  document.querySelectorAll("[data-names]").forEach(function(e){ e.textContent = names; });
  document.title = names + " \u2013 Wedding Invitation";
  $("envSub").textContent = C.envelope.subtitle;
  $("envHint").textContent = C.envelope.hint;

  /* ---------- hero ---------- */
  $("hGroom").textContent = C.groom;
  $("hBride").textContent = C.bride;
  $("hDay").textContent = dp.weekday + ",";
  $("hDate").textContent = dp.day + " " + dp.month + " " + dp.year;
  $("hTime").textContent = clock(start) + dash + clock(end);
  $("hVenue").textContent = C.venue.name;
  $("hPlace").textContent = C.venue.place;

  /* shrink single-line hero text until it fits its box */
  function fitAll(){
    document.querySelectorAll(".fit").forEach(function(el){
      el.style.fontSize = "";
      var size = parseFloat(getComputedStyle(el).fontSize), n = 0;
      while(el.scrollWidth > el.clientWidth + 1 && n++ < 40){ size *= 0.96; el.style.fontSize = size + "px"; }
    });
  }
  fitAll();
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  window.addEventListener("resize", fitAll);

  /* ---------- photo + message ---------- */
  $("photo").src = C.photo.src; $("photo").alt = C.photo.alt;
  var msg = $("message"); msg.textContent = "";
  C.message.forEach(function(p, i){
    if(i){ msg.appendChild(document.createElement("br")); msg.appendChild(document.createElement("br")); }
    msg.appendChild(document.createTextNode(p));
  });

  /* ---------- wedding info ---------- */
  lines($("wLeft"), [clock(start, true) + dash + clock(end, true), dp.weekday]);
  $("wDay").textContent = dp.day;
  lines($("wRight"), [dp.month, dp.year]);

  (function calendar(){
    var y = +dm.year, m = +dm.month, day = +dm.day, H = "";
    ["Su","Mo","Tu","We","Th","Fr","Sa"].forEach(function(d){ H += '<div class="h">' + d + '</div>'; });
    var first = new Date(y, m - 1, 1).getDay(), n = new Date(y, m, 0).getDate();
    for(var i = 0; i < first; i++) H += "<div></div>";
    for(var d = 1; d <= n; d++) H += '<div><div class="x' + (d === day ? " on" : "") + '">' + d + "</div></div>";
    $("calg").innerHTML = H;
    $("calh").textContent = dp.month + " " + y;
  })();

  function gcal(d){ return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
  $("addcal").href = "https://calendar.google.com/calendar/render?action=TEMPLATE"
    + "&text=" + encodeURIComponent("Wedding \u2013 " + names)
    + "&dates=" + gcal(start) + "/" + gcal(end)
    + "&location=" + encodeURIComponent(C.venue.name + ", " + C.venue.place);

  /* ---------- countdown (never negative) ---------- */
  var cd = document.querySelectorAll("#cd b");
  function tick(){
    var d = Math.max(0, start - Date.now());
    var v = [Math.floor(d / 864e5), Math.floor(d / 36e5) % 24, Math.floor(d / 6e4) % 60, Math.floor(d / 1e3) % 60];
    v.forEach(function(x, i){ cd[i].textContent = String(x).padStart(2, "0"); });
    var sb = cd[3];
    if(sb.dataset.s !== String(v[3])){ sb.dataset.s = String(v[3]); sb.classList.remove("pop"); void sb.offsetWidth; sb.classList.add("pop"); }
  }
  tick(); setInterval(tick, 1000);

  /* ---------- families ---------- */
  var fg = $("families");
  C.families.forEach(function(f){
    var box = document.createElement("div"); box.className = "fbox fade";
    var h = document.createElement("h4"); h.textContent = f.name;
    var ln = document.createElement("div"); ln.className = "ln";
    var p1 = document.createElement("p"); lines(p1, f.parents);
    var p2 = document.createElement("p"); lines(p2, f.address);
    box.append(h, ln, p1, p2); fg.appendChild(box);
  });

  /* ---------- dress code ---------- */
  if(C.dressCode && C.dressCode.length){
    $("dress").hidden = false;
    C.dressCode.forEach(function(s){
      var d = document.createElement("div"), i = document.createElement("i");
      i.style.background = s.color; d.append(i, document.createTextNode(s.name)); $("swatches").appendChild(d);
    });
  }

  /* ---------- venue ---------- */
  var mapUrl = C.venue.mapUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.venue.name + " " + C.venue.place);
  ["venueImg", "venueName", "venueBtn"].forEach(function(id){ $(id).href = mapUrl; });
  $("venueImg").setAttribute("aria-label", "Open " + C.venue.name + " in Google Maps");
  $("venueName").textContent = C.venue.name;
  $("venuePlace").textContent = C.venue.place;

  /* ---------- footer ---------- */
  $("fLabel").textContent = C.footer.label;
  C.footer.hosts.forEach(function(h){
    var g = document.createElement("div"); g.className = "fhost";
    var n = document.createElement("h2"); n.className = "script"; lines(n, h.names);
    var p = document.createElement("p"); p.className = "caps fnote"; p.textContent = h.note;
    g.append(n, p); $("fHosts").appendChild(g);
  });
  lines($("fBless"), C.footer.blessing);

  /* ---------- envelope + music ---------- */
  var env = $("env"), music = $("bgMusic"), mbtn = $("musicBtn");
  if(C.music) music.src = C.music; else music = null;
  function syncMusic(){
    var playing = !music.paused;
    mbtn.classList.toggle("off", !playing);
    mbtn.setAttribute("aria-pressed", String(playing));
    mbtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  }
  if(music){
    music.addEventListener("play", syncMusic);
    music.addEventListener("pause", syncMusic);
    music.addEventListener("error", function(){ mbtn.hidden = true; });
    mbtn.addEventListener("click", function(){ if(music.paused){ var p = music.play(); if(p && p.catch) p.catch(function(){}); } else music.pause(); });
  }
  var opened = false;
  function openEnv(){
    if(opened) return; opened = true;
    env.classList.add("open");
    document.body.style.overflow = "";
    if(music){ var p = music.play(); if(p && p.catch) p.catch(function(){}); mbtn.hidden = false; syncMusic(); }
  }
  document.body.style.overflow = "hidden";
  env.addEventListener("click", openEnv);
  env.addEventListener("keydown", function(e){ if(e.key === "Enter" || e.key === " "){ e.preventDefault(); openEnv(); } });

  /* ---------- scroll reveal ---------- */
  var fades = document.querySelectorAll(".fade");
  if("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting) e.target.classList.add("in"); }); }, {threshold: .15});
    fades.forEach(function(e){ io.observe(e); });
  } else fades.forEach(function(e){ e.classList.add("in"); });
})();
