
document.addEventListener("DOMContentLoaded", function () {

  var cur = 0, tot = 5;
  var pills = [], sections = [], dots = [];
  var dotsWrap = document.getElementById("dots");

  for (var i = 0; i < tot; i++) {
    var pill = document.getElementById("pill-" + i);
    var sec = document.getElementById("sec-" + i);

    if (pill) pills.push(pill);
    if (sec) sections.push(sec);

    if (dotsWrap) {
      var d = document.createElement("div");
      d.className = "dot";
      d.id = "d" + i;
      dotsWrap.appendChild(d);
      dots.push(d);
    }
  }

  function goTo(n) {
    if (n < 0 || n >= sections.length) return;

    if (sections[cur]) sections[cur].classList.remove("active");
    if (pills[cur]) pills[cur].classList.remove("active");

    cur = n;

    if (sections[cur]) sections[cur].classList.add("active");
    if (pills[cur]) pills[cur].classList.add("active");

    dots.forEach(function (d, i) {
      d.className = "dot" + (i === cur ? " active" : i < cur ? " done" : "");
    });

    var btnPrev = document.getElementById("btnPrev");
    var btnNext = document.getElementById("btnNext");
    var progLbl = document.getElementById("progLbl");

    if (btnPrev) btnPrev.disabled = cur === 0;
    if (btnNext) btnNext.textContent = cur === tot - 1 ? "Start investing →" : "Next →";
    if (progLbl) progLbl.textContent = (cur + 1) + " of " + tot;

    var nav = document.querySelector(".nav-wrap");
    if (nav) window.scrollTo({ top: nav.offsetTop - 5, behavior: "smooth" });
  }

  function addClick(el, fn) {
    if (!el) return;

    el.addEventListener("click", fn);

    el.addEventListener("touchend", function (e) {
      e.preventDefault();
      fn();
    }, { passive: false });
  }

  addClick(document.getElementById("btnNext"), function () { goTo(cur + 1); });
  addClick(document.getElementById("btnPrev"), function () { goTo(cur - 1); });

  for (let i = 0; i < pills.length; i++) {
    addClick(pills[i], function () { goTo(i); });
  }

  // MODAL DATA (unchanged)
  var modals = window.modals || {};

  window.openM = function (key) {
    var d = modals[key];
    if (!d) return;

    var mEy = document.getElementById("mEy");
    var mTitle = document.getElementById("mTitle");
    var mBody = document.getElementById("mBody");
    var modalBg = document.getElementById("modalBg");

    if (mEy) mEy.textContent = d.ey;
    if (mTitle) mTitle.textContent = d.title;
    if (mBody) mBody.innerHTML = d.body;

    if (modalBg) modalBg.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  function closeM() {
    var modalBg = document.getElementById("modalBg");
    if (modalBg) modalBg.classList.remove("open");
    document.body.style.overflow = "";
  }

  addClick(document.getElementById("modalClose"), closeM);
  addClick(document.getElementById("mOk"), closeM);
  addClick(document.getElementById("mCl"), closeM);

  var modalBg = document.getElementById("modalBg");
  if (modalBg) {
    modalBg.addEventListener("click", function (e) {
      if (e.target === this) closeM();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeM();
  });

  // SWIPE CLOSE
  var modalBox = document.getElementById("modalBox");
  if (modalBox) {
    var touchStartY = 0;

    modalBox.addEventListener("touchstart", function (e) {
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    modalBox.addEventListener("touchmove", function (e) {
      if (this.scrollTop === 0 && e.touches[0].clientY - touchStartY > 60) {
        closeM();
      }
    }, { passive: true });
  }

  goTo(0);

});
