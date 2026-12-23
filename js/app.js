/**
 * KOMSOS RPD Linktree — Core Application & Motion
 * Zero frameworks, inline crisp SVGs, GSAP progressive animation.
 */
(() => {
  "use strict";

  const CONFIG = window.LINKTREE_CONFIG;
  if (!CONFIG) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /**
   * Inline Brand SVG Icons (zero extra HTTP requests, sharp on 3x Retina displays)
   */
  const ICONS = {
    facebook: `
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <clipPath id="fbClip"><circle cx="16" cy="16" r="15"/></clipPath>
        </defs>
        <g clip-path="url(#fbClip)">
          <circle cx="16" cy="16" r="15" fill="#1877F2"/>
          <path d="M20.9 20.6L21.6 16H17.2V13C17.2 11.7 17.8 10.5 19.8 10.5H21.8V6.6C21.8 6.6 20 6.3 18.3 6.3C14.7 6.3 12.4 8.5 12.4 12.4V16H8.4V20.6H12.4V31.5H17.2V20.6H20.9Z" fill="#FFFFFF"/>
        </g>
      </svg>
    `,
    instagram: `
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stop-color="#FDF497"/>
            <stop offset="5%" stop-color="#FDF497"/>
            <stop offset="45%" stop-color="#FD5949"/>
            <stop offset="60%" stop-color="#D6249F"/>
            <stop offset="90%" stop-color="#285AEB"/>
          </radialGradient>
        </defs>
        <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="url(#igGrad)"/>
        <rect x="6.5" y="6.5" width="19" height="19" rx="5.5" stroke="#FFFFFF" stroke-width="2.1"/>
        <circle cx="16" cy="16" r="4.6" stroke="#FFFFFF" stroke-width="2.1"/>
        <circle cx="21.6" cy="10.4" r="1.35" fill="#FFFFFF"/>
      </svg>
    `,
    website: `
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="webGrad" x1="3" y1="3" x2="29" y2="29" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#0284C7"/>
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="14.5" fill="url(#webGrad)"/>
        <circle cx="16" cy="16" r="10" stroke="#E0F2FE" stroke-width="1.5"/>
        <ellipse cx="16" cy="16" rx="4.8" ry="10" stroke="#E0F2FE" stroke-width="1.5"/>
        <path d="M6.5 13H25.5M6.5 19H25.5" stroke="#E0F2FE" stroke-width="1.4"/>
        <path d="M18.8 18.2L26.5 21.2L23 22.8L21.4 26.3L18.8 18.2Z" fill="#FFFFFF" stroke="#0369A1" stroke-width="1" stroke-linejoin="round"/>
      </svg>
    `,
    tiktok: `
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="#0B0B0F" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
        <path d="M18.6 8.2C19.4 9.7 20.8 10.7 22.5 10.9V13.9C21 13.8 19.6 13.3 18.5 12.5V18.8C18.5 22 15.9 24.4 12.8 24.4C9.7 24.4 7.3 21.9 7.3 18.8C7.3 15.8 9.7 13.3 12.8 13.3C13.2 13.3 13.6 13.4 14 13.5V16.6C13.6 16.4 13.2 16.3 12.8 16.3C11.4 16.3 10.3 17.4 10.3 18.8C10.3 20.2 11.4 21.3 12.8 21.3C14.2 21.3 15.4 20.2 15.4 18.7V7.4H18.4C18.4 7.7 18.5 8 18.6 8.2Z" fill="#25F4EE" transform="translate(-0.9 -0.6)"/>
        <path d="M18.6 8.2C19.4 9.7 20.8 10.7 22.5 10.9V13.9C21 13.8 19.6 13.3 18.5 12.5V18.8C18.5 22 15.9 24.4 12.8 24.4C9.7 24.4 7.3 21.9 7.3 18.8C7.3 15.8 9.7 13.3 12.8 13.3C13.2 13.3 13.6 13.4 14 13.5V16.6C13.6 16.4 13.2 16.3 12.8 16.3C11.4 16.3 10.3 17.4 10.3 18.8C10.3 20.2 11.4 21.3 12.8 21.3C14.2 21.3 15.4 20.2 15.4 18.7V7.4H18.4C18.4 7.7 18.5 8 18.6 8.2Z" fill="#FE2C55" transform="translate(0.9 0.7)"/>
        <path d="M18.6 8.2C19.4 9.7 20.8 10.7 22.5 10.9V13.9C21 13.8 19.6 13.3 18.5 12.5V18.8C18.5 22 15.9 24.4 12.8 24.4C9.7 24.4 7.3 21.9 7.3 18.8C7.3 15.8 9.7 13.3 12.8 13.3C13.2 13.3 13.6 13.4 14 13.5V16.6C13.6 16.4 13.2 16.3 12.8 16.3C11.4 16.3 10.3 17.4 10.3 18.8C10.3 20.2 11.4 21.3 12.8 21.3C14.2 21.3 15.4 20.2 15.4 18.7V7.4H18.4C18.4 7.7 18.5 8 18.6 8.2Z" fill="#FFFFFF"/>
      </svg>
    `,
    youtube: `
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M29.6 10.1C29.3 8.9 28.3 7.9 27.1 7.6C24.9 7 16 7 16 7C16 7 7.1 7 4.9 7.6C3.7 7.9 2.7 8.9 2.4 10.1C1.8 12.3 1.8 16 1.8 16C1.8 16 1.8 19.7 2.4 21.9C2.7 23.1 3.7 24.1 4.9 24.4C7.1 25 16 25 16 25C16 25 24.9 25 27.1 24.4C28.3 24.1 29.3 23.1 29.6 21.9C30.2 19.7 30.2 16 30.2 16C30.2 16 30.2 12.3 29.6 10.1Z" fill="#FF0000"/>
        <path d="M13.2 19.9L20.1 16L13.2 12.1V19.9Z" fill="#FFFFFF"/>
      </svg>
    `,
    default: `
      <svg viewBox="0 0 24 24" fill="none" stroke="#93C5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
      </svg>
    `
  };

  const ARROW_ICON = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M17 7H8M17 7V16"/>
    </svg>
  `;

  /**
   * 1. Hydrate Profile & Footer from config.js
   */
  function renderProfile() {
    const { profile, footer } = CONFIG;
    const nameEl = document.querySelector("#profileName span");
    const subtitleEl = document.getElementById("profileSubtitle");
    const bioEl = document.getElementById("profileBio");
    const avatarContainer = document.getElementById("profileAvatar");
    const verifiedBadge = document.querySelector(".verified-badge");
    const yearEl = document.getElementById("currentYear");
    const footerEl = document.getElementById("footerText");

    if (nameEl && profile.name) nameEl.textContent = profile.name;
    if (subtitleEl && profile.subtitle) subtitleEl.textContent = profile.subtitle;
    if (bioEl && profile.bio) bioEl.textContent = profile.bio;
    if (verifiedBadge) verifiedBadge.style.display = profile.verified ? "inline-block" : "none";

    if (avatarContainer && profile.avatarUrl) {
      const img = document.createElement("img");
      img.src = profile.avatarUrl;
      img.alt = profile.avatarAlt || profile.name;
      img.decoding = "async";
      img.loading = "eager";
      avatarContainer.replaceChildren(img);
    }

    const currentYear = new Date().getFullYear();
    if (yearEl) {
      yearEl.textContent = String(currentYear);
    }
    if (footerEl && footer?.text) {
      footerEl.textContent = `\u00A9 ${currentYear} ${footer.text}`;
    }
  }

  /**
   * 2. Render Links Stack
   */
  function renderLinks() {
    const listEl = document.getElementById("linksList");
    if (!listEl || !Array.isArray(CONFIG.links)) return;

    const fragment = document.createDocumentFragment();

    CONFIG.links.forEach((item) => {
      const li = document.createElement("li");
      li.className = "link-item";

      const anchor = document.createElement("a");
      anchor.className = "link-btn";
      anchor.href = item.url;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.setAttribute("aria-label", `${item.label} — Buka ${item.platform}`);
      if (item.accent) {
        anchor.style.setProperty("--brand-accent", item.accent);
      }

      const iconWrap = document.createElement("span");
      iconWrap.className = "link-btn__icon";
      iconWrap.innerHTML = ICONS[item.icon] || ICONS.default;

      const labelSpan = document.createElement("span");
      labelSpan.className = "link-btn__label";
      labelSpan.textContent = item.label;

      const arrowSpan = document.createElement("span");
      arrowSpan.className = "link-btn__arrow";
      arrowSpan.innerHTML = ARROW_ICON;

      anchor.append(iconWrap, labelSpan, arrowSpan);
      li.appendChild(anchor);
      fragment.appendChild(li);
    });

    listEl.replaceChildren(fragment);
  }

  /**
   * 3. Native Web Share + Clipboard Fallback Toast
   */
  let toastTimer = null;

  function showToast(message) {
    const toastEl = document.getElementById("toast");
    if (!toastEl) return;

    toastEl.textContent = message;
    toastEl.classList.add("is-visible");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  function initShareButton() {
    const shareBtn = document.getElementById("shareBtn");
    if (!shareBtn) return;

    shareBtn.addEventListener("click", async () => {
      const shareData = {
        title: CONFIG.profile.shareTitle || document.title,
        text: CONFIG.profile.shareText || "",
        url: window.location.href
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          // Ignore user cancel; fallback only on actual failure
          if (err && err.name === "AbortError") return;
        }
      }

      // Clipboard fallback
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(window.location.href);
          showToast("Tautan berhasil disalin!");
        } else {
          const tempInput = document.createElement("input");
          tempInput.value = window.location.href;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          tempInput.remove();
          showToast("Tautan berhasil disalin!");
        }
      } catch {
        showToast("Salin URL dari address bar browser");
      }
    });
  }

  /**
   * 4. GSAP Staggered Entrance & Desktop Ambient Spotlight
   * Uses gsap.from() + clearProps so content stays 100% visible if GSAP is offline.
   */
  function initAnimations() {
    if (prefersReducedMotion || typeof window.gsap === "undefined") return;

    const gsap = window.gsap;
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".top-bar", {
      y: -10,
      opacity: 0,
      duration: 0.35,
      clearProps: "transform,opacity"
    })
      .from(
        ".profile__avatar-wrap",
        {
          scale: 0.86,
          opacity: 0,
          duration: 0.44,
          ease: "back.out(1.5)",
          clearProps: "transform,opacity"
        },
        "-=0.22"
      )
      .from(
        ".profile__identity > *",
        {
          y: 12,
          opacity: 0,
          duration: 0.38,
          stagger: 0.05,
          clearProps: "transform,opacity"
        },
        "-=0.28"
      )
      .from(
        ".link-item",
        {
          y: 16,
          opacity: 0,
          duration: 0.4,
          stagger: 0.055,
          clearProps: "transform,opacity"
        },
        "-=0.22"
      )
      .from(
        ".footer",
        {
          opacity: 0,
          duration: 0.32,
          clearProps: "opacity"
        },
        "-=0.18"
      );

    // Subtle floating ambient background orbs
    gsap.to(".bg-glow--top", {
      y: 18,
      duration: 5.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".bg-glow--bottom", {
      y: -16,
      x: -12,
      duration: 6.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Desktop-only smooth cursor spotlight
    if (hasFinePointer) {
      const spotlight = document.getElementById("bgSpotlight");
      if (spotlight) {
        const moveX = gsap.quickTo(spotlight, "x", { duration: 0.55, ease: "power3.out" });
        const moveY = gsap.quickTo(spotlight, "y", { duration: 0.55, ease: "power3.out" });

        window.addEventListener(
          "pointermove",
          (e) => {
            if (!spotlight.classList.contains("is-active")) {
              spotlight.classList.add("is-active");
            }
            moveX(e.clientX);
            moveY(e.clientY);
          },
          { passive: true }
        );

        document.addEventListener("pointerleave", () => {
          spotlight.classList.remove("is-active");
        });
      }
    }
  }

  // Bootstrap
  renderProfile();
  renderLinks();
  initShareButton();
  initAnimations();
})();
