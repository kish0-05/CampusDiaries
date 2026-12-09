
/* Campus Diaries — small, tactile interactions */
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-button");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      document.body.classList.remove("menu-open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  // A little paper note on the homepage. Drag it around like a desktop window.
  const hero = document.querySelector(".hero");
  if (hero && !document.querySelector(".cd-float-note")) {
    const note = document.createElement("div");
    note.className = "cd-float-note";
    note.setAttribute("role", "note");
    note.setAttribute("aria-label", "A little note from Campus Diaries");
    note.innerHTML = 'collect moments,<br>not just plans<small>— a diary reminder</small>';
    hero.appendChild(note);
    note.style.right = "3.5%";
    note.style.bottom = "7%";

    let active = false, startX = 0, startY = 0, left = 0, top = 0;
    const down = (event) => {
      active = true;
      note.classList.add("dragging");
      const rect = note.getBoundingClientRect();
      const parent = hero.getBoundingClientRect();
      left = rect.left - parent.left;
      top = rect.top - parent.top;
      startX = event.clientX;
      startY = event.clientY;
      note.style.right = "auto";
      note.style.bottom = "auto";
      note.style.left = left + "px";
      note.style.top = top + "px";
      note.setPointerCapture?.(event.pointerId);
    };
    const move = (event) => {
      if (!active) return;
      const maxX = Math.max(0, hero.clientWidth - note.offsetWidth);
      const maxY = Math.max(0, hero.clientHeight - note.offsetHeight);
      note.style.left = Math.min(maxX, Math.max(0, left + event.clientX - startX)) + "px";
      note.style.top = Math.min(maxY, Math.max(0, top + event.clientY - startY)) + "px";
    };
    const up = () => { active = false; note.classList.remove("dragging"); };
    note.addEventListener("pointerdown", down);
    note.addEventListener("pointermove", move);
    note.addEventListener("pointerup", up);
    note.addEventListener("pointercancel", up);
  }

  // Gentle reveal for sections and cards, with a no-motion fallback.
  const revealTargets = document.querySelectorAll(
    ".story-card, .chapter, .latest-story, .about-copy, .newsletter-paper, .featured-post, .small-post"
  );
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("cd-in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => {
      el.style.opacity = "0";
      el.style.transform = (el.classList.contains("story-card") ? "translateY(18px) rotate(-.7deg)" : "translateY(18px)");
      el.style.transition = "opacity .65s ease, transform .65s cubic-bezier(.2,.7,.2,1)";
      observer.observe(el);
    });
    const style = document.createElement("style");
    style.textContent = ".cd-in-view{opacity:1!important;transform:none!important}";
    document.head.appendChild(style);
  }
});
