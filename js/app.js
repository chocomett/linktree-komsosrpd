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
   * Note: unique gradient/clip IDs per icon type avoid SVG ID collisions across duplicate platforms.
   */
  let svgUid = 0;

  function getIconSvg(type) {
    svgUid += 1;
    const uid = svgUid;

    switch (type) {
      case "facebook":
        return `
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <clipPath id="fbClip-${uid}"><circle cx="16" cy="16" r="15"/></clipPath>
            </defs>
            <g clip-path="url(#fbClip-${uid})">
              <circle cx="16" cy="16" r="15" fill="#1877F2"/>
              <path d="M20.9 20.6L21.6 16H17.2V13C17.2 11.7 17.8 10.5 19.8 10.5H21.8V6.6C21.8 6.6 20 6.3 18.3 6.3C14.7 6.3 12.4 8.5 12.4 12.4V16H8.4V20.6H12.4V31.5H17.2V20.6H20.9Z" fill="#FFFFFF"/>
            </g>
          </svg>
        `;
      case "instagram":
        return `
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <radialGradient id="igGrad-${uid}" cx="30%" cy="107%" r="150%">
                <stop offset="0%" stop-color="#FDF497"/>
                <stop offset="5%" stop-color="#FDF497"/>
                <stop offset="45%" stop-color="#FD5949"/>
                <stop offset="60%" stop-color="#D6249F"/>
                <stop offset="90%" stop-color="#285AEB"/>
              </radialGradient>
            </defs>
            <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="url(#igGrad-${uid})"/>
            <rect x="6.5" y="6.5" width="19" height="19" rx="5.5" stroke="#FFFFFF" stroke-width="2.1"/>
            <circle cx="16" cy="16" r="4.6" stroke="#FFFFFF" stroke-width="2.1"/>
            <circle cx="21.6" cy="10.4" r="1.35" fill="#FFFFFF"/>
          </svg>
        `;
      case "website":
        return `
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <linearGradient id="webGrad-${uid}" x1="3" y1="3" x2="29" y2="29" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#38BDF8"/>
                <stop offset="100%" stop-color="#0284C7"/>
              </linearGradient>
            </defs>
            <circle cx="16" cy="16" r="14.5" fill="url(#webGrad-${uid})"/>
            <circle cx="16" cy="16" r="10" stroke="#E0F2FE" stroke-width="1.5"/>
            <ellipse cx="16" cy="16" rx="4.8" ry="10" stroke="#E0F2FE" stroke-width="1.5"/>
            <path d="M6.5 13H25.5M6.5 19H25.5" stroke="#E0F2FE" stroke-width="1.4"/>
            <path d="M18.8 18.2L26.5 21.2L23 22.8L21.4 26.3L18.8 18.2Z" fill="#FFFFFF" stroke="#0369A1" stroke-width="1" stroke-linejoin="round"/>
          </svg>
        `;
      case "tiktok":
        return `
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="1.5" y="1.5" width="29" height="29" rx="8" fill="#0B0B0F" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
            <path d="M18.6 8.2C19.4 9.7 20.8 10.7 22.5 10.9V13.9C21 13.8 19.6 13.3 18.5 12.5V18.8C18.5 22 15.9 24.4 12.8 24.4C9.7 24.4 7.3 21.9 7.3 18.8C7.3 15.8 9.7 13.3 12.8 13.3C13.2 13.3 13.6 13.4 14 13.5V16.6C13.6 16.4 13.2 16.3 12.8 16.3C11.4 16.3 10.3 17.4 10.3 18.8C10.3 20.2 11.4 21.3 12.8 21.3C14.2 21.3 15.4 20.2 15.4 18.7V7.4H18.4C18.4 7.7 18.5 8 18.6 8.2Z" fill="#25F4EE" transform="translate(-0.9 -0.6)"/>
            <path d="M18.6 8.2C19.4 9.7 20.8 10.7 22.5 10.9V13.9C21 13.8 19.6 13.3 18.5 12.5V18.8C18.5 22 15.9 24.4 12.8 24.4C9.7 24.4 7.3 21.9 7.3 18.8C7.3 15.8 9.7 13.3 12.8 13.3C13.2 13.3 13.6 13.4 14 13.5V16.6C13.6 16.4 13.2 16.3 12.8 16.3C11.4 16.3 10.3 17.4 10.3 18.8C10.3 20.2 11.4 21.3 12.8 21.3C14.2 21.3 15.4 20.2 15.4 18.7V7.4H18.4C18.4 7.7 18.5 8 18.6 8.2Z" fill="#FE2C55" transform="translate(0.9 0.7)"/>
            <path d="M18.6 8.2C19.4 9.7 20.8 10.7 22.5 10.9V13.9C21 13.8 19.6 13.3 18.5 12.5V18.8C18.5 22 15.9 24.4 12.8 24.4C9.7 24.4 7.3 21.9 7.3 18.8C7.3 15.8 9.7 13.3 12.8 13.3C13.2 13.3 13.6 13.4 14 13.5V16.6C13.6 16.4 13.2 16.3 12.8 16.3C11.4 16.3 10.3 17.4 10.3 18.8C10.3 20.2 11.4 21.3 12.8 21.3C14.2 21.3 15.4 20.2 15.4 18.7V7.4H18.4C18.4 7.7 18.5 8 18.6 8.2Z" fill="#FFFFFF"/>
          </svg>
        `;
      case "youtube":
        return `
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M29.6 10.1C29.3 8.9 28.3 7.9 27.1 7.6C24.9 7 16 7 16 7C16 7 7.1 7 4.9 7.6C3.7 7.9 2.7 8.9 2.4 10.1C1.8 12.3 1.8 16 1.8 16C1.8 16 1.8 19.7 2.4 21.9C2.7 23.1 3.7 24.1 4.9 24.4C7.1 25 16 25 16 25C16 25 24.9 25 27.1 24.4C28.3 24.1 29.3 23.1 29.6 21.9C30.2 19.7 30.2 16 30.2 16C30.2 16 30.2 12.3 29.6 10.1Z" fill="#FF0000"/>
            <path d="M13.2 19.9L20.1 16L13.2 12.1V19.9Z" fill="#FFFFFF"/>
          </svg>
        `;
      case "whatsapp":
        return `
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="16" cy="16" r="15" fill="#25D366"/>
            <path d="M16 7.4C11.3 7.4 7.5 11.2 7.5 15.9C7.5 17.6 8 19.2 8.9 20.5L7.6 24.6L11.9 23.3C13.1 24 14.5 24.4 16 24.4C20.7 24.4 24.5 20.6 24.5 15.9C24.5 11.2 20.7 7.4 16 7.4Z" stroke="#FFFFFF" stroke-width="1.9" stroke-linejoin="round"/>
            <path d="M13.4 11.8C13.2 11.3 13 11.3 12.7 11.3H12.2C12 11.3 11.6 11.4 11.3 11.8C11 12.1 10.3 12.8 10.3 14.2C10.3 15.6 11.3 17 11.5 17.2C11.7 17.4 13.5 20.4 16.5 21.5C18.9 22.4 19.4 22.2 20 22.1C20.5 22 21.6 21.4 21.9 20.7C22.1 20 22.1 19.4 22 19.3C21.9 19.1 21.7 19 21.3 18.8C21 18.6 19.5 17.9 19.2 17.8C18.9 17.7 18.7 17.7 18.5 18C18.3 18.3 17.7 19 17.5 19.2C17.3 19.4 17.2 19.4 16.8 19.2C16.4 19 15.2 18.6 13.8 17.4C12.7 16.4 12 15.2 11.8 14.8C11.6 14.5 11.8 14.3 12 14.1C12.1 13.9 12.3 13.7 12.5 13.5C12.7 13.3 12.7 13.1 12.9 12.9C13 12.7 12.9 12.5 12.8 12.3L13.4 11.8Z" fill="#FFFFFF"/>
          </svg>
        `;
      default:
        return `
          <svg viewBox="0 0 24 24" fill="none" stroke="#93C5FD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
          </svg>
        `;
    }
  }

  const ARROW_ICON = `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M17 7H8M17 7V16"/>
    </svg>
  `;

  /**
   * 1. Hydrate Profile & Footer from config.js
   */
  function renderProfile() {
    const { profile, footer } = CONFIG;
    const nameEl = document.getElementById("profileName");
    const subtitleEl = document.getElementById("profileSubtitle");
    const bioEl = document.getElementById("profileBio");
    const logoEl = document.getElementById("profileLogo");
    const yearEl = document.getElementById("currentYear");
    const footerEl = document.getElementById("footerText");

    if (nameEl && profile.name) nameEl.textContent = profile.name;
    if (subtitleEl && profile.subtitle) subtitleEl.textContent = profile.subtitle;
    if (bioEl && profile.bio) bioEl.textContent = profile.bio;
    if (logoEl) {
      if (profile.logoUrl) logoEl.src = profile.logoUrl;
      if (profile.logoAlt) logoEl.alt = profile.logoAlt;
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
      iconWrap.innerHTML = getIconSvg(item.icon);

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
          if (err && err.name === "AbortError") return;
        }
      }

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
   * 4. GSAP Snappy Entrance & Desktop Ambient Spotlight
   */
  function initAnimations() {
    if (prefersReducedMotion || typeof window.gsap === "undefined") return;

    const gsap = window.gsap;
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".profile__avatar-wrap", {
      scale: 0.86,
      opacity: 0,
      duration: 0.44,
      ease: "back.out(1.5)",
      clearProps: "transform,opacity"
    })
      .from(
        ".profile__identity > *",
        {
          y: 10,
          opacity: 0,
          duration: 0.36,
          stagger: 0.05,
          clearProps: "transform,opacity"
        },
        "-=0.24"
      )
      .from(
        ".link-item",
        {
          y: 14,
          opacity: 0,
          duration: 0.38,
          stagger: 0.048,
          clearProps: "transform,opacity"
        },
        "-=0.2"
      )
      .from(
        ".footer, .share-btn",
        {
          opacity: 0,
          duration: 0.3,
          clearProps: "opacity"
        },
        "-=0.18"
      );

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
