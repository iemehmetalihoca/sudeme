(() => {
  "use strict";

  const config = window.SUDE_SITE;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function safeImage(img, src, fallback) {
    img.src = src;
    img.addEventListener("error", () => {
      if (img.src.endsWith(fallback)) return;
      img.src = fallback;
    }, { once: true });
  }

  function fillContent() {
    $("#heroEyebrow").textContent = config.hero.eyebrow;
    $("#heroTitle").textContent = config.hero.title;
    $("#heroSubtitle").textContent = config.hero.subtitle;
    safeImage($("#heroImage"), config.hero.cover, config.hero.coverFallback);
    if (config.hero.objectPosition) $("#heroImage").style.objectPosition = config.hero.objectPosition;
    const finaleArt = $("#finaleArt");
    if (finaleArt && config.finale.art) safeImage(finaleArt, config.finale.art, config.finale.art);

    $("#introTitle").textContent = config.intro.title;
    $("#introBody").textContent = config.intro.body;
    $("#letterTitle").textContent = config.letter.title;
    $("#letterSign").textContent = config.letter.sign;
    $("#finaleTitle").textContent = config.finale.title;
    $("#finaleText").textContent = config.finale.text;
    $("#finaleButtonText").textContent = config.finale.button;
    $("#footerNames").textContent = `${config.names.you.toUpperCase()} × ${config.names.her.toUpperCase()}`;

    $("#letterParagraphs").innerHTML = config.letter.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join("");

    $("#timeline").innerHTML = config.timeline.map(item => `
      <article class="timeline__item reveal">
        <span class="timeline__number">${escapeHtml(item.year)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.text)}</p>
      </article>
    `).join("");

    $("#memoryTrack").innerHTML = config.memories.map((item, index) => `
      <article class="memory-card memory-card--${escapeHtml(item.layout || "landscape")}" tabindex="0" data-index="${index}" aria-label="${escapeHtml(item.title)} fotoğrafını aç" style="--memory-image:url('${escapeHtml(item.image)}');--scene-index:${index}">
        <div class="memory-card__image">
          <span class="memory-card__number">${String(index + 1).padStart(2, "0")} / ${String(config.memories.length).padStart(2, "0")}</span>
          <img class="memory-card__photo" src="${item.image}" data-fallback="${item.fallback}" alt="${escapeHtml(item.title)} anınız" loading="lazy" style="object-position:${escapeHtml(item.objectPosition || "center center")}" />
        </div>
        <div class="memory-card__shade"></div>
        <div class="memory-card__caption">
          <small>${escapeHtml(item.date)}</small>
          <h3>${escapeHtml(item.title)}</h3>
          ${item.text ? `<p>${escapeHtml(item.text)}</p>` : ""}
        </div>
        <span class="memory-card__scroll-cue" aria-hidden="true">SONRAKİ ANI <i></i></span>
      </article>
    `).join("");

    $$(".memory-card__photo").forEach(img => img.addEventListener("error", () => {
      img.src = img.dataset.fallback;
      img.closest(".memory-card__image")?.style.setProperty("--memory-image", `url('${img.dataset.fallback}')`);
    }, { once: true }));

    const doubledQuotes = [...config.classicQuotes, ...config.classicQuotes];
    $("#quoteRail").innerHTML = doubledQuotes.map(item => `
      <article class="quote-card">
        <blockquote>“${escapeHtml(item.quote)}”</blockquote>
        <cite>${escapeHtml(item.author)}</cite>
      </article>
    `).join("");

    setReason(0);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
    })[char]);
  }

  function initPreloader() {
    const preloader = $("#preloader");
    document.body.classList.add("is-locked");
    const hide = () => {
      preloader.classList.add("is-hidden");
      document.body.classList.remove("is-locked");
      setTimeout(() => preloader.remove(), 900);
    };
    setTimeout(hide, reducedMotion ? 200 : 1600);
  }

  function initReveal() {
    const items = $$(".reveal");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach(item => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .14, rootMargin: "0px 0px -8%" });
    items.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 4, 3) * 90}ms`;
      observer.observe(item);
    });
  }

  function initCounters() {
    const start = new Date(config.relationshipStart);

    const update = () => {
      const now = new Date();
      const days = Math.max(0, Math.floor((now - start) / 86400000));
      $("#daysTogether").textContent = `${days.toLocaleString("tr-TR")} gün`;
    };

    update();
    setInterval(update, 60000);
  }

  function initNavigation() {
    const links = $$(".chapter-nav a");
    const scenes = $$(".scene");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => link.classList.toggle("is-active", link.hash === `#${entry.target.id}`));
      });
    }, { threshold: .3 });
    scenes.forEach(scene => observer.observe(scene));
  }

  function initGallery() {
    const gallery = $("#gallery");
    const track = $("#memoryTrack");
    if (!gallery || !track) return;

    gallery.style.height = "auto";
    track.style.transform = "none";

    const cards = $$(".memory-card", track);
    if (!cards.length) return;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      cards.forEach(card => card.classList.add("is-active"));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle("is-active", entry.isIntersecting && entry.intersectionRatio > .42);
      });
    }, { threshold: [0, .2, .42, .65, .9] });

    cards.forEach(card => observer.observe(card));
    cards[0].classList.add("is-active");
  }

  function initPhotoModal() {
    const modal = $("#photoModal");
    const image = $("#modalImage");
    const kicker = $("#modalKicker");
    const title = $("#modalTitle");

    const open = index => {
      const item = config.memories[index];
      image.src = item.image;
      image.onerror = () => { image.src = item.fallback; };
      kicker.textContent = item.date;
      title.textContent = item.title;
      modal.hidden = false;
      document.body.classList.add("is-locked");
    };
    const close = () => {
      modal.hidden = true;
      document.body.classList.remove("is-locked");
    };

    $$(".memory-card").forEach(card => {
      card.addEventListener("click", () => open(Number(card.dataset.index)));
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") open(Number(card.dataset.index));
      });
    });
    $("#closePhoto").addEventListener("click", close);
    modal.addEventListener("click", event => { if (event.target === modal) close(); });
    addEventListener("keydown", event => { if (event.key === "Escape" && !modal.hidden) close(); });
  }

  let poemTimer;
  function typePoem() {
    clearInterval(poemTimer);
    const target = $("#poemText");
    const full = config.originalPoem.join("\n");
    if (reducedMotion) {
      target.textContent = full;
      return;
    }
    target.textContent = "";
    let index = 0;
    poemTimer = setInterval(() => {
      target.textContent += full[index] || "";
      index += 1;
      if (index >= full.length) clearInterval(poemTimer);
    }, 24);
  }

  function initPoem() {
    let started = false;
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !started) {
        started = true;
        typePoem();
      }
    }, { threshold: .3 });
    observer.observe($("#poem"));
    $("#replayPoem").addEventListener("click", typePoem);
  }

  let currentReason = 0;
  function setReason(index) {
    currentReason = index;
    $("#reasonNumber").textContent = String(index + 1).padStart(2, "0");
    $("#reasonText").textContent = config.reasons[index];
  }

  function initReasons() {
    const card = $("#reasonCard");
    card.addEventListener("click", () => {
      card.classList.remove("is-changing");
      void card.offsetWidth;
      card.classList.add("is-changing");
      setTimeout(() => setReason((currentReason + 1) % config.reasons.length), 270);
      setTimeout(() => card.classList.remove("is-changing"), 600);
    });
  }

  function initLetter() {
    const envelope = $("#envelope");
    const dialog = $("#letterDialog");
    envelope.addEventListener("click", () => {
      envelope.classList.add("is-open");
      envelope.setAttribute("aria-expanded", "true");
      setTimeout(() => {
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      }, reducedMotion ? 0 : 800);
    });
    $("#closeLetter").addEventListener("click", () => {
      dialog.close?.();
      dialog.removeAttribute("open");
      envelope.classList.remove("is-open");
      envelope.setAttribute("aria-expanded", "false");
    });
    dialog.addEventListener("click", event => {
      const rect = dialog.getBoundingClientRect();
      const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
      if (outside) $("#closeLetter").click();
    });
  }

  function initStars() {
    const canvas = $("#starCanvas");
    const ctx = canvas.getContext("2d");
    let stars = [];
    let raf;

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.min(170, Math.floor(innerWidth / 8)) }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 1.25 + .15,
        a: Math.random() * .5 + .08,
        s: Math.random() * .09 + .02
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const star of stars) {
        star.y -= star.s;
        if (star.y < -3) star.y = innerHeight + 3;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,235,239,${star.a})`;
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    resize();
    if (!reducedMotion) draw(); else {
      ctx.fillStyle = "rgba(255,255,255,.15)";
      stars.forEach(star => ctx.fillRect(star.x, star.y, 1, 1));
    }
    addEventListener("resize", resize);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else if (!reducedMotion) draw();
    });
  }

  function initPointerEffects() {
    const glow = $("#cursorGlow");
    addEventListener("pointermove", event => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }, { passive: true });

    $$(".magnetic").forEach(item => {
      item.addEventListener("pointermove", event => {
        const rect = item.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * .12;
        const y = (event.clientY - rect.top - rect.height / 2) * .18;
        item.style.transform = `translate3d(${x}px,${y}px,0)`;
      });
      item.addEventListener("pointerleave", () => item.style.transform = "");
    });
  }

  function initCinemaMode() {
    const button = $("#cinemaButton");
    let timer;
    const start = () => {
      document.body.classList.add("cinema-mode");
      button?.setAttribute("aria-pressed", "true");
      let last = performance.now();
      const step = now => {
        if (!document.body.classList.contains("cinema-mode")) return;
        const delta = now - last;
        last = now;
        scrollBy(0, delta * .022);
        if (scrollY + innerHeight >= document.documentElement.scrollHeight - 5) stop();
        else timer = requestAnimationFrame(step);
      };
      timer = requestAnimationFrame(step);
    };
    const stop = () => {
      document.body.classList.remove("cinema-mode");
      button?.setAttribute("aria-pressed", "false");
      cancelAnimationFrame(timer);
    };
    button?.addEventListener("click", () => document.body.classList.contains("cinema-mode") ? stop() : start());
    $("#playFilm")?.addEventListener("click", () => { scrollTo({ top: 0, behavior: "smooth" }); setTimeout(start, 500); });
    addEventListener("keydown", event => { if (event.key === "Escape") stop(); });
    addEventListener("wheel", () => { if (document.body.classList.contains("cinema-mode")) stop(); }, { passive: true });
  }

  function initOurSong() {
    const audio = $("#ourSong");
    const button = $("#soundButton");
    const badge = $("#songBadge");
    const songTitle = $("#songTitle");
    const music = config.music || {};
    const targetVolume = Math.min(1, Math.max(0, Number(music.volume ?? .52)));
    let fadeFrame = 0;
    let hasStarted = false;

    if (!audio || !button || !music.src) {
      button?.setAttribute("hidden", "");
      badge?.setAttribute("hidden", "");
      return;
    }

    audio.src = music.src;
    audio.volume = 0;
    audio.loop = true;
    songTitle.textContent = music.title || "Bizim şarkımız";

    const setUi = playing => {
      button.setAttribute("aria-pressed", String(playing));
      button.setAttribute("title", playing ? "Müziği durdur" : "Bizim şarkımızı çal");
      button.setAttribute("aria-label", playing ? "Bizim şarkımızı durdur" : "Bizim şarkımızı çal");
      badge.classList.toggle("is-playing", playing);
      badge.setAttribute("title", playing ? "Bizim şarkımızı durdur" : "Bizim şarkımızı çal");
      badge.setAttribute("aria-label", playing ? "Bizim şarkımızı durdur" : "Bizim şarkımızı çal");
      document.body.classList.toggle("music-playing", playing);
    };

    const fadeTo = (to, duration = 1200, after) => {
      cancelAnimationFrame(fadeFrame);
      const from = audio.volume;
      const startedAt = performance.now();
      const step = now => {
        const progress = Math.min(1, (now - startedAt) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        audio.volume = from + (to - from) * eased;
        if (progress < 1) fadeFrame = requestAnimationFrame(step);
        else after?.();
      };
      fadeFrame = requestAnimationFrame(step);
    };

    const play = async ({ gentle = true } = {}) => {
      if (!audio.paused) return true;
      try {
        if (!hasStarted) audio.currentTime = 0;
        audio.volume = gentle ? 0 : targetVolume;
        await audio.play();
        hasStarted = true;
        setUi(true);
        if (gentle) fadeTo(targetVolume, reducedMotion ? 250 : 2200);
        return true;
      } catch (error) {
        setUi(false);
        return false;
      }
    };

    const pause = () => {
      if (audio.paused) return;
      fadeTo(0, reducedMotion ? 120 : 550, () => {
        audio.pause();
        setUi(false);
      });
    };

    const toggle = event => {
      event?.stopPropagation();
      audio.paused ? play() : pause();
    };

    button.addEventListener("click", toggle);
    badge?.addEventListener("click", toggle);
    badge?.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle(event);
      }
    });
    audio.addEventListener("play", () => setUi(true));
    audio.addEventListener("pause", () => setUi(false));
    audio.addEventListener("error", () => {
      setUi(false);
      badge.classList.add("has-error");
      button.setAttribute("title", "Müzik dosyası açılamadı");
    });

    // Tarayıcılar sesli otomatik oynatmayı engeller. İlk bilinçli dokunuşta
    // şarkıyı yumuşakça başlatır; ses düğmesine dokunulduysa kontrolü ona bırakır.
    const startOnFirstIntent = event => {
      if (event.target.closest?.("#soundButton")) return;
      play().then(started => {
        if (started) {
          document.removeEventListener("pointerdown", startOnFirstIntent, true);
          document.removeEventListener("keydown", startOnFirstIntent, true);
        }
      });
    };
    document.addEventListener("pointerdown", startOnFirstIntent, true);
    document.addEventListener("keydown", startOnFirstIntent, true);

    $("#playFilm")?.addEventListener("click", () => play());
    $(".primary-button")?.addEventListener("click", () => play());

    if ("mediaSession" in navigator && "MediaMetadata" in window) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: music.title || "Seni Gördüm Rüyamda",
        artist: music.artist || "Şenceylik ft. Canozan",
        album: music.label || "Bizim şarkımız"
      });
      navigator.mediaSession.setActionHandler?.("play", () => play({ gentle: false }));
      navigator.mediaSession.setActionHandler?.("pause", pause);
    }
  }

  function initFinale() {
    const canvas = $("#confettiCanvas");
    const ctx = canvas.getContext("2d");
    let particles = [];
    let raf;

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener("resize", resize);

    const burst = () => {
      const colors = ["#ffd3d8", "#e7a0ad", "#d7bd8a", "#ffffff", "#9f5570"];
      particles = Array.from({ length: reducedMotion ? 30 : 180 }, () => ({
        x: innerWidth / 2,
        y: innerHeight * .56,
        vx: (Math.random() - .5) * 15,
        vy: -Math.random() * 15 - 3,
        g: .18 + Math.random() * .12,
        r: 3 + Math.random() * 6,
        a: 1,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - .5) * .2,
        color: colors[Math.floor(Math.random() * colors.length)]
      }));
      cancelAnimationFrame(raf);
      animate();
    };

    const animate = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      particles = particles.filter(p => p.a > .015 && p.y < innerHeight + 30);
      for (const p of particles) {
        p.vy += p.g;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.a *= .992;
        ctx.save();
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
        ctx.restore();
      }
      if (particles.length) raf = requestAnimationFrame(animate);
      else ctx.clearRect(0, 0, innerWidth, innerHeight);
    };

    $("#heartButton").addEventListener("click", () => {
      burst();
      $("#finalMessage").textContent = "Seni seviyorum Su'dem. Bugün, yarın ve bütün ihtimallerde… İyi ki doğdun. ♥";
    });
  }

  fillContent();
  initPreloader();
  initReveal();
  initCounters();
  initNavigation();
  initGallery();
  initPhotoModal();
  initPoem();
  initReasons();
  initLetter();
  initStars();
  initPointerEffects();
  initCinemaMode();
  initOurSong();
  initFinale();
})();
