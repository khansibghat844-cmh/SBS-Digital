/* SBS Digitals — Lightweight Interactive JS (Zero Bloat) */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Drawer
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      drawer.classList.toggle("is-open", !expanded);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        menuBtn.setAttribute("aria-expanded", "false");
        drawer.classList.remove("is-open");
        menuBtn.focus();
      }
    });
  }

  // 2. Mobile Submenu Accordion
  document.querySelectorAll(".mobile-submenu-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("aria-controls");
      const sub = targetId ? document.getElementById(targetId) : null;
      if (!sub) return;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      sub.classList.toggle("is-open", !expanded);
    });
  });

  // 3. Desktop Services Dropdown Toggle
  const dropdownParents = document.querySelectorAll(".has-dropdown");
  dropdownParents.forEach((parent) => {
    const trigger = parent.querySelector(".nav-caret-btn");
    if (!trigger) return;
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const isOpen = parent.classList.contains("is-open");
      dropdownParents.forEach((p) => p.classList.remove("is-open"));
      parent.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  document.addEventListener("click", (e) => {
    dropdownParents.forEach((parent) => {
      if (!parent.contains(e.target)) {
        parent.classList.remove("is-open");
        const trigger = parent.querySelector(".nav-caret-btn");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      }
    });
  });

  // 4A. Selected Projects Horizontal Scroller (Desktop auto-glide; Mobile/Tablet snap 1 card per click)
  const scroller = document.getElementById("projects-scroller");
  const scrollerPrev = document.getElementById("projects-prev");
  const scrollerNext = document.getElementById("projects-next");
  const scrollerPills = document.querySelectorAll(".selected-names-bar [data-project-idx]");
  const showcaseWrap = document.querySelector(".selected-projects-showcase");

  if (scroller) {
    const cards = Array.from(scroller.querySelectorAll(".mini-project-card"));
    const mqTabletOrMobile = window.matchMedia("(max-width: 1100px)");
    let isPaused = false;
    let isDragging = false;
    let pauseUntil = 0;
    let floatPos = scroller.scrollLeft;
    let startX = 0;
    let scrollStart = 0;
    let activeCardIdx = 0;

    const pauseAutoFor = (ms) => {
      pauseUntil = performance.now() + ms;
    };

    const syncActivePill = (idx) => {
      activeCardIdx = idx;
      scrollerPills.forEach((p) => {
        p.classList.toggle("is-active", Number(p.getAttribute("data-project-idx")) === idx);
      });
    };

    const scrollToCard = (idx) => {
      const total = cards.length;
      if (!total) return;
      const targetIdx = ((idx % total) + total) % total;
      const card = cards[targetIdx];
      if (!card) return;
      const target = mqTabletOrMobile.matches
        ? Math.max(0, card.offsetLeft - Math.max(0, (scroller.clientWidth - card.offsetWidth) / 2))
        : Math.max(0, card.offsetLeft - 24);
      floatPos = target;
      scroller.scrollTo({ left: target, behavior: "smooth" });
      syncActivePill(targetIdx);
    };

    if (scrollerPrev) {
      scrollerPrev.addEventListener("click", () => {
        pauseAutoFor(2400);
        if (mqTabletOrMobile.matches) {
          scrollToCard(activeCardIdx - 1);
        } else {
          const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
          const target = scroller.scrollLeft <= 12 ? maxScroll : Math.max(0, scroller.scrollLeft - 320);
          floatPos = target;
          scroller.scrollTo({ left: target, behavior: "smooth" });
        }
      });
    }

    if (scrollerNext) {
      scrollerNext.addEventListener("click", () => {
        pauseAutoFor(2400);
        if (mqTabletOrMobile.matches) {
          scrollToCard(activeCardIdx + 1);
        } else {
          const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
          const target = scroller.scrollLeft >= maxScroll - 12 ? 0 : Math.min(maxScroll, scroller.scrollLeft + 320);
          floatPos = target;
          scroller.scrollTo({ left: target, behavior: "smooth" });
        }
      });
    }

    scrollerPills.forEach((pill) => {
      const idx = Number(pill.getAttribute("data-project-idx"));
      pill.addEventListener("mouseenter", () => {
        pauseAutoFor(2400);
        scrollToCard(idx);
      });
      pill.addEventListener("click", (e) => {
        if (mqTabletOrMobile.matches) {
          e.preventDefault();
          pauseAutoFor(2400);
          scrollToCard(idx);
        }
      });
    });

    scroller.addEventListener("pointerdown", (e) => {
      isDragging = true;
      pauseAutoFor(2000);
      startX = e.pageX - scroller.offsetLeft;
      scrollStart = scroller.scrollLeft;
    });

    window.addEventListener("pointerup", () => {
      if (isDragging) {
        isDragging = false;
        floatPos = scroller.scrollLeft;
      }
    });

    scroller.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const x = e.pageX - scroller.offsetLeft;
      scroller.scrollLeft = scrollStart - (x - startX);
      floatPos = scroller.scrollLeft;
    });

    scroller.addEventListener("scroll", () => {
      if (!mqTabletOrMobile.matches) return;
      const center = scroller.scrollLeft + scroller.clientWidth / 2;
      let closest = 0;
      let bestDist = Infinity;
      cards.forEach((c, i) => {
        const cCenter = c.offsetLeft + c.offsetWidth / 2;
        const dist = Math.abs(cCenter - center);
        if (dist < bestDist) {
          bestDist = dist;
          closest = i;
        }
      });
      syncActivePill(closest);
    }, { passive: true });

    if (showcaseWrap) {
      ["mouseenter", "focusin", "touchstart"].forEach((ev) => {
        showcaseWrap.addEventListener(ev, () => { isPaused = true; }, { passive: true });
      });
      ["mouseleave", "focusout", "touchend"].forEach((ev) => {
        showcaseWrap.addEventListener(ev, () => {
          isPaused = false;
          floatPos = scroller.scrollLeft;
        }, { passive: true });
      });
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      let lastTime = 0;
      const autoGlide = (ts) => {
        if (!mqTabletOrMobile.matches && lastTime && !isPaused && !isDragging && ts > pauseUntil) {
          const maxScroll = scroller.scrollWidth - scroller.clientWidth;
          if (maxScroll > 4) {
            const delta = Math.min(ts - lastTime, 64);
            floatPos += delta * 0.038;
            if (floatPos >= maxScroll) floatPos = 0;
            scroller.scrollLeft = Math.floor(floatPos);
          }
        } else if (ts <= pauseUntil) {
          floatPos = scroller.scrollLeft;
        }
        lastTime = ts;
        window.requestAnimationFrame(autoGlide);
      };
      window.requestAnimationFrame(autoGlide);
    }
  }

  // 4B. Section 6 Responsive Case Study Carousel (3-Col Desktop Grid -> 1-Front-Card Slider on Tablet/Mobile)
  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const track = carousel.querySelector("[data-carousel-track]");
    const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
    if (!track || !slides.length) return;

    const prevBtn = carousel.querySelector("[data-carousel-prev]");
    const nextBtn = carousel.querySelector("[data-carousel-next]");
    const counterEl = carousel.querySelector("[data-carousel-counter]");
    const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
    const jumpBtns = Array.from(carousel.querySelectorAll("[data-carousel-jump]"));
    const mqSlider = window.matchMedia("(max-width: 1100px)");
    let activeIdx = 0;
    let touchStartX = 0;
    let touchStartY = 0;

    const syncSlider = (nextIdx) => {
      const total = slides.length;
      activeIdx = ((nextIdx % total) + total) % total;

      if (mqSlider.matches) {
        track.style.transform = `translateX(-${activeIdx * 100}%)`;
        slides.forEach((slide, idx) => {
          slide.setAttribute("aria-hidden", String(idx !== activeIdx));
        });
      } else {
        track.style.transform = "";
        slides.forEach((slide) => {
          slide.removeAttribute("aria-hidden");
        });
      }

      dots.forEach((dot, idx) => {
        const isCurrent = idx === activeIdx;
        dot.classList.toggle("is-active", isCurrent);
        dot.setAttribute("aria-selected", String(isCurrent));
      });
      jumpBtns.forEach((btn) => {
        const target = Number(btn.getAttribute("data-carousel-jump"));
        btn.classList.toggle("is-active", target === activeIdx);
        btn.setAttribute("aria-pressed", String(target === activeIdx));
      });
      if (counterEl) {
        counterEl.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      }
    };

    if (prevBtn) prevBtn.addEventListener("click", () => syncSlider(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => syncSlider(activeIdx + 1));
    dots.forEach((dot) => dot.addEventListener("click", () => syncSlider(Number(dot.getAttribute("data-carousel-dot")))));
    jumpBtns.forEach((btn) => btn.addEventListener("click", () => syncSlider(Number(btn.getAttribute("data-carousel-jump")))));

    const viewport = carousel.querySelector(".carousel-viewport");
    if (viewport) {
      viewport.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      }, { passive: true });
      viewport.addEventListener("touchend", (e) => {
        if (!mqSlider.matches) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          syncSlider(dx < 0 ? activeIdx + 1 : activeIdx - 1);
        }
      }, { passive: true });
    }

    mqSlider.addEventListener("change", () => syncSlider(activeIdx));
    syncSlider(0);
  });

  // 5. Accessible FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });

  // 6. Scroll-to-Top Button
  const scrollBtn = document.getElementById("sbs-scroll-top");
  if (scrollBtn) {
    const syncScrollBtn = () => {
      scrollBtn.classList.toggle("is-visible", window.scrollY > 360);
    };
    window.addEventListener("scroll", syncScrollBtn, { passive: true });
    syncScrollBtn();

    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 7. Interactive Plan / Goal Pre-Selection (Pricing, Contact, Diagnostics)
  document.querySelectorAll("[data-select-target][data-select-value]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectId = btn.getAttribute("data-select-target");
      const val = btn.getAttribute("data-select-value");
      const sel = selectId ? document.getElementById(selectId) : null;
      if (sel && val) {
        sel.value = val;
        const bannerId = sel.getAttribute("data-banner-id");
        const banner = bannerId ? document.getElementById(bannerId) : null;
        if (banner) {
          banner.hidden = false;
          banner.textContent = `Selected Scope: ${sel.options[sel.selectedIndex]?.text || val}`;
        }
      }
      if (btn.classList.contains("tab-chip")) {
        btn.parentElement?.querySelectorAll(".tab-chip").forEach((c) => {
          c.classList.toggle("is-active", c === btn);
        });
      }
    });
  });

  // 8. Interactive Standards & Pillar Spotlight Tabs (About & Services)
  document.querySelectorAll("[data-spotlight-group]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.getAttribute("data-spotlight-group");
      const targetId = btn.getAttribute("data-spotlight-id");
      document.querySelectorAll(`[data-spotlight-group="${group}"]`).forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      document.querySelectorAll(`[data-spotlight-card="${group}"]`).forEach((card) => {
        card.classList.toggle("is-highlighted", card.id === targetId);
      });
    });
  });

  // 9. Services Core Capabilities Filter
  const svcFilterBtns = document.querySelectorAll("[data-service-filter]");
  const svcCards = document.querySelectorAll("[data-service-group]");
  if (svcFilterBtns.length && svcCards.length) {
    svcFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-service-filter");
        svcFilterBtns.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        svcCards.forEach((card) => {
          const group = card.getAttribute("data-service-group");
          card.style.display = (filter === "all" || group === filter) ? "" : "none";
        });
      });
    });
  }

  // 10. Portfolio Page: Interactive Lost Revenue Impact Estimator
  const rangeTraffic = document.getElementById("rangeTraffic");
  const rangeDrop = document.getElementById("rangeDrop");
  const rangeLtv = document.getElementById("rangeLtv");
  const valTraffic = document.getElementById("valTraffic");
  const valDrop = document.getElementById("valDrop");
  const valLtv = document.getElementById("valLtv");
  const estimatorTotal = document.getElementById("estimatorTotal");

  if (rangeTraffic && rangeDrop && rangeLtv && estimatorTotal) {
    const updateEstimator = () => {
      const traffic = Number(rangeTraffic.value);
      const drop = Number(rangeDrop.value);
      const ltv = Number(rangeLtv.value);
      const annualImpact = Math.round(traffic * (drop / 100) * 0.015 * ltv * 12);

      if (valTraffic) valTraffic.textContent = `${traffic.toLocaleString("en-US")} visitors`;
      if (valDrop) valDrop.textContent = `${drop}% drop`;
      if (valLtv) valLtv.textContent = `$${ltv.toLocaleString("en-US")}`;
      estimatorTotal.textContent = `$${annualImpact.toLocaleString("en-US")} / yr`;
    };

    [rangeTraffic, rangeDrop, rangeLtv].forEach((input) => {
      input.addEventListener("input", updateEstimator);
    });
    updateEstimator();
  }

  // 11. Portfolio Page: Case Study Filter Tabs
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const caseCards = document.querySelectorAll("[data-category]");
  if (filterBtns.length && caseCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        caseCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const show = filter === "all" || cat === filter;
          card.style.display = show ? "" : "none";
        });
      });
    });
  }

  // 12. Web3Forms AJAX Submission with Accessible Live Feedback
  document.querySelectorAll("form[data-web3forms]").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const statusEl = form.querySelector(".form-status");
      const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : "";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending Request...";
      }
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.className = "form-status is-pending";
        statusEl.textContent = "Submitting your brief securely to SBS Digitals...";
      }

      try {
        const formData = new FormData(form);
        const res = await fetch(form.getAttribute("action") || "https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" }
        });
        const data = await res.json();
        if (res.ok && data.success) {
          if (statusEl) {
            statusEl.className = "form-status is-success";
            statusEl.textContent = "Thank you — your brief has been received by our Surrey team. Expect a direct reply via info@sbsdigitals.com within 24 hours.";
          }
          form.reset();
        } else {
          throw new Error(data.message || "Submission failed");
        }
      } catch (_err) {
        if (statusEl) {
          statusEl.className = "form-status is-error";
          statusEl.textContent = "Could not complete direct submission right now. Please email info@sbsdigitals.com or call +1 (604) 753-7543.";
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  });
});
