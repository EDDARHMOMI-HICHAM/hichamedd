/**
- HICHAM EDD — MULTI-PAGE APPLICATION JAVASCRIPT
- Handles Shared Language Persistence across all HTML pages,
- 1.0s Translation Overlay, Calculator, Modals, Sliders, and Scroll Animations.
 */

(function () {
  'use strict';

  const WHATSAPP_PHONE = "212653342503";
  let currentLang = 'fr'; // Default French

  let currentBrandbookIndex = 0;

  // Social Carousel (1080x1350) Dataset
  const socialSlides = [
    {
      num: 1,
      title: { fr: "Slide 1 : Hook Principal & Offre de Lancement", darija: "سلايد 1 : الهوك الرئيسي وعرض الإطلاق" },
      desc: { fr: "Visuel d'accroche avec packshot produit ultra-détaillé et typographie impactante.", darija: "صورة افتتاحية جذابة مع إبراز المنتوج بجودة عالية وتيبوغرافي قوي يوقف الزائر." }
    },
    {
      num: 2,
      title: { fr: "Slide 2 : La Douleur / Problème Résolu", darija: "سلايد 2 : المشكل اللي كيعاني منو الكليان" },
      desc: { fr: "Mise en avant des frustrations clients et contraste visuel percutant.", darija: "تسليط الضوء على المعاناة اليومية للكليان وكيفاش الحل كيبدل التجربة ديالو." }
    },
    {
      num: 3,
      title: { fr: "Slide 3 : Les Bénéfices & Ingrédients Clés", darija: "سلايد 3 : المميزات والمكونات الطبيعية" },
      desc: { fr: "Infographie claire avec icônes sur-mesure et zoom macro sur les finitions.", darija: "إنفوجرافيك توضيحي بالمكونات الفعالة مع أيقونات خاصة كتسهل الفهم السريع." }
    },
    {
      num: 4,
      title: { fr: "Slide 4 : Preuve Sociale & Avis Clients", darija: "سلايد 4 : آراء العملاء وشهادات الثقة" },
      desc: { fr: "Témoignages vérifiés avec notes 5 étoiles et photos réelles d'utilisatrices.", darija: "شهادات حقيقية من كليان جربو المنتوج مع تقييم 5 نجوم لتعزيز الثقة قبل الشراء." }
    },
    {
      num: 5,
      title: { fr: "Slide 5 : Comparatif Avant / Après", darija: "سلايد 5 : مقارنة قبل وبعد الاستعمال" },
      desc: { fr: "Démonstration visuelle indiscutable des résultats obtenus après utilisation.", darija: "مقارنة بصرية واضحة للنتائج الملموسة بعد الاستعمال اللي كتقنع المترددين." }
    },
    {
      num: 6,
      title: { fr: "Slide 6 : Appel à l'Action & Code Promo", darija: "سلايد 6 : دعوة للشراء وكود التخفيض" },
      desc: { fr: "Bouton d'action contrasté, mention de la livraison gratuite partout au Maroc.", darija: "زر بارز مع كود التخفيض والتأكيد على التوصيل السريع والدفع عند الاستلام." }
    }
  ];

  let currentSocialIndex = 0;

  // =========================================================================
  // INITIALIZATION ON ANY HTML PAGE
  // =========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    highlightActivePageNav();
    fixFooterSocialIcons();
    fixPaymentBankBadges();
    initLayoutOverlapFixes();
    initScrollObserver();
    initCalculator();
    initFAQ();
    initContactForm();
    initSliders();
    if (typeof window.initAudit === 'function' && document.getElementById('audit-questions-view')) {
      window.initAudit();
    }
  });

  // =========================================================================
  // LANGUAGE SYSTEM ACROSS MULTI-PAGE SITES
  // =========================================================================
  function initLanguage() {
    const saved = localStorage.getItem('hicham_lang');
    if (saved === 'darija' || saved === 'fr') {
      currentLang = saved;
    } else {
      currentLang = 'fr'; // Default French
    }
    applyLanguage(currentLang);
  }

  window.toggleLanguage = function () {
    const targetLang = currentLang === 'fr' ? 'darija' : 'fr';
    triggerLanguageSwitch(targetLang);
  };

  function triggerLanguageSwitch(targetLang) {
    const overlay = document.getElementById('lang-switch-overlay');
    const overlayText = document.getElementById('lang-switch-text');
    
    if (overlay && overlayText) {
      if (targetLang === 'darija') {
        overlayText.innerText = "جاري الترجمة إلى الدارجة المغربية...";
        overlayText.style.fontFamily = "var(--font-ar)";
      } else {
        overlayText.innerText = "Traduction en français en cours...";
        overlayText.style.fontFamily = "var(--font-fr)";
      }
      overlay.classList.add('active');
    }

    setTimeout(() => {
      currentLang = targetLang;
      localStorage.setItem('hicham_lang', currentLang);
      applyLanguage(currentLang);
      
      if (overlay) {
        setTimeout(() => {
          overlay.classList.remove('active');
        }, 200);
      }
    }, 1000);
  }

function applyLanguage(lang) {
    if (!window.translations || !window.translations[lang]) return;
    const dict = window.translations[lang];

    document.documentElement.lang = lang === 'darija' ? 'ar' : 'fr';
    document.documentElement.dir = dict.dir;
    document.title = dict.siteTitle;

    // Bouton de langue : Drapeaux SVG (compatibles Brave/Windows/Mac) + Français / العربية
    const frFlagSvg = '<svg class="w-4 h-3 rounded-[2px] flex-shrink-0" viewBox="0 0 3 2"><rect width="1" height="2" fill="#002395"/><rect x="1" width="1" height="2" fill="#FFFFFF"/><rect x="2" width="1" height="2" fill="#ED2939"/></svg>';
    const maFlagSvg = '<svg class="w-4 h-3 rounded-[2px] flex-shrink-0" viewBox="0 0 30 20"><rect width="30" height="20" fill="#C1272D"/><path d="M15 5.8 L17.47 13.4 L11 8.7 L19 8.7 L12.53 13.4 Z" fill="none" stroke="#006233" stroke-width="1.2"/></svg>';

    document.querySelectorAll('button[onclick="toggleLanguage()"]').forEach(btn => {
      const frActive = lang === 'fr';
      btn.innerHTML = `
        <span class="flex items-center gap-2 whitespace-nowrap">
          <span class="inline-flex items-center gap-1.5 text-xs transition-all ${frActive ? 'text-white font-bold opacity-100' : 'text-gray-400 opacity-55 hover:opacity-90'}">
            ${frFlagSvg}
            <span>Français</span>
          </span>
          <span class="text-[11px] text-brand-gold font-bold">⇄</span>
          <span class="inline-flex items-center gap-1.5 text-xs transition-all ${!frActive ? 'text-white font-bold opacity-100' : 'text-gray-400 opacity-55 hover:opacity-90'}" style="font-family: var(--font-ar);">
            ${maFlagSvg}
            <span>العربية</span>
          </span>
        </span>
      `;
    });

    // Translate all elements with data-i18n
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = getNestedValue(dict, key);
      if (val !== undefined) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = val;
        } else {
          el.innerHTML = val;
        }
      }
    });

    // Call dedicated blog translations if present
    if (typeof window.applyBlogArticleTranslations === 'function') {
      window.applyBlogArticleTranslations(lang);
    }

    // Re-render Calculator if present on page
    if (typeof calculateRate === 'function' && document.getElementById('calc-discounted-price')) {
      calculateRate();
    }

    // Re-render Brandbook & Social Slides if present
    if (document.getElementById('brandbook-current-img')) {
      updateBrandbookView();
    }
    if (typeof renderSocialSlide === 'function' && document.getElementById('social-slide-wrapper')) {
      renderSocialSlide();
    }

    updateAllWhatsAppLinks();
    window.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang } }));
  }

  function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined) ? acc[part] : undefined, obj);
  }

  // =========================================================================
  // NAVBAR ACTIVE STATE IN MULTI-PAGE ARCHITECTURE
  // =========================================================================
  function highlightActivePageNav() {
    const path = window.location.pathname.toLowerCase();
    let pageName = 'home';

    if (path.includes('services')) pageName = 'services';
    else if (path.includes('portfolio.html') || path.includes('/portfolio/') || path.endsWith('/portfolio')) pageName = 'portfolio';
    else if (path.includes('blog.html') || path.includes('/blog/') || path.endsWith('/blog')) pageName = 'blog';
    else if (path.includes('about')) pageName = 'about';
    else if (path.includes('contact')) pageName = 'contact';
    else if (path.includes('challenge')) pageName = 'challenge';
    else if (path.includes('audit')) pageName = 'audit';
    else if (path.includes('privacy') || path.includes('terms')) pageName = '';
    else if (path !== '/' && !path.endsWith('/index.html') && !path.endsWith('/')) {
      pageName = 'portfolio';
    }

    document.querySelectorAll('.nav-link-btn').forEach(btn => {
      const target = btn.getAttribute('data-page');
      if (target === pageName) {
        btn.classList.add('text-brand-gold', 'bg-brand-card', 'font-bold');
        btn.classList.remove('text-gray-300');
      } else {
        btn.classList.remove('text-brand-gold', 'bg-brand-card', 'font-bold');
        btn.classList.add('text-gray-300');
      }
    });

    // تلوين الرابط النشط حتى فـ قائمة التليفون
    document.querySelectorAll('#mobile-menu nav a').forEach(link => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      const isMatch =
        (pageName === 'home' && href.includes('index.html')) ||
        (pageName && pageName !== 'home' && href.includes(pageName));
      if (isMatch) {
        link.classList.add('text-brand-gold', 'bg-brand-card', 'font-bold');
        link.classList.remove('text-gray-300');
      } else {
        link.classList.remove('text-brand-gold', 'bg-brand-card', 'font-bold');
        link.classList.add('text-gray-300');
      }
    });

    const chalBtn = document.getElementById('nav-challenge-btn');
    if (chalBtn) {
      if (pageName === 'challenge') {
        chalBtn.classList.add('ring-2', 'ring-brand-gold');
      } else {
        chalBtn.classList.remove('ring-2', 'ring-brand-gold');
      }
    }
  }

  window.toggleMobileMenu = function () {
    const menu = document.getElementById('mobile-menu');
    if (menu) {
      menu.classList.toggle('hidden');
    }
  };

  // Close mobile drawer when clicking any link inside it
  document.addEventListener('click', (e) => {
    const mobileMenu = document.getElementById('mobile-menu');
    if (!mobileMenu || mobileMenu.classList.contains('hidden')) return;
    
    // If clicked on a link inside mobileMenu, close it
    if (e.target.closest('#mobile-menu a')) {
      mobileMenu.classList.add('hidden');
    }
  });

  // =========================================================================
  // INTERACTIVE DAY SPRINT ESTIMATOR (Sur Devis)
  // =========================================================================
  let selectedServiceType = 'design';
  let selectedSprintDays = 1;

  function initCalculator() {
    if (!document.getElementById('calc-discounted-price')) return;

    window.selectServiceModule = function (type) {
      if (type !== 'design' && type !== 'video') type = 'design';
      selectedServiceType = type;

      document.querySelectorAll('.calc-service-btn').forEach(btn => {
        if (btn.getAttribute('data-service') === type) {
          btn.classList.add('border-brand-gold', 'bg-brand-gold/10', 'text-white');
          btn.classList.remove('border-brand-border', 'bg-brand-card', 'text-gray-300');
        } else {
          btn.classList.remove('border-brand-gold', 'bg-brand-gold/10', 'text-white');
          btn.classList.add('border-brand-border', 'bg-brand-card', 'text-gray-300');
        }
      });
      calculateRate();
    };

    window.selectSprintDays = function (days) {
      selectedSprintDays = parseInt(days, 10) || 1;
      if (selectedSprintDays < 1) selectedSprintDays = 1;
      if (selectedSprintDays > 5) selectedSprintDays = 5;

      document.querySelectorAll('.calc-day-btn').forEach(btn => {
        if (parseInt(btn.getAttribute('data-days'), 10) === selectedSprintDays) {
          btn.classList.add('bg-brand-gold', 'text-black', 'font-extrabold', 'border-brand-gold');
          btn.classList.remove('bg-brand-surface', 'text-gray-300', 'border-brand-border');
        } else {
          btn.classList.remove('bg-brand-gold', 'text-black', 'font-extrabold', 'border-brand-gold');
          btn.classList.add('bg-brand-surface', 'text-gray-300', 'border-brand-border');
        }
      });
      calculateRate();
    };

    calculateRate();
  }

  function calculateRate() {
    const elOriginal = document.getElementById('calc-original-price');
    const elDiscounted = document.getElementById('calc-discounted-price');
    const elSavings = document.getElementById('calc-savings-badge');
    const elSummaryService = document.getElementById('calc-summary-service');
    const elSummaryDays = document.getElementById('calc-summary-days');
    const elWhatsappBtn = document.getElementById('calc-whatsapp-btn');

    const dayWord = currentLang === 'fr' 
      ? (selectedSprintDays === 1 ? '1 Jour' : `${selectedSprintDays} Jours`) 
      : (selectedSprintDays === 1 ? 'نهار واحد (1)' : `${selectedSprintDays} أيام (${selectedSprintDays})`);

    let serviceName = "";
    if (selectedServiceType === 'design') {
      serviceName = currentLang === 'fr' ? "Graphic Design" : "غرافيك ديزاين";
    } else {
      serviceName = currentLang === 'fr' ? "Video Editing & Reels IA" : "فيديو إيديتينغ وريلز بالذكاء الاصطناعي والمونتاج";
    }

    if (elOriginal) {
      elOriginal.innerText = `${serviceName} • ${dayWord}`;
      elOriginal.className = "text-sm font-semibold text-gray-300 font-mono";
    }
    if (elDiscounted) {
      elDiscounted.innerText = currentLang === 'fr' ? "Sur devis" : "عرض ثمن (Devis)";
      elDiscounted.className = "price-new text-2xl sm:text-3xl font-black text-brand-gold font-mono";
    }
    if (elSavings) {
      elSavings.className = "px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-mono";
      elSavings.innerHTML = currentLang === 'fr'
        ? "Devis préalable & Facture légale inclus"
        : "يتضمن Devis مسبق و Facture قانونية";
    }
    if (elSummaryService) elSummaryService.innerText = serviceName;
    if (elSummaryDays) elSummaryDays.innerText = dayWord;

    if (elWhatsappBtn) {
      const msg = currentLang === 'fr'
        ? `Bonjour Hicham, je souhaite demander un devis personnalisé pour un sprint de ${dayWord} en [${serviceName}] (avec Devis préalable et Facture légale). Quelles sont vos disponibilités cette semaine ?`
        : `السلام عليكم هشام، باغي نطلب عرض ثمن مخصص (Devis) لسبرينت ديال ${dayWord} فـ [${serviceName}] (مع Facture قانونية). واش متاح هاد الأسبوع ؟`;
      
      elWhatsappBtn.onclick = () => {
        window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      };
    }
  }

  // =========================================================================
  // MODALS & SLIDERS
  // =========================================================================
  function initSliders() {
    if (document.getElementById('brandbook-current-img')) updateBrandbookView();
    if (typeof renderSocialSlide === 'function' && document.getElementById('social-slide-wrapper')) renderSocialSlide();
  }

  // =========================================================================
  // SCROLL ANIMATIONS
  // =========================================================================
  function initScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: "0px 0px -30px 0px"
    });

    document.querySelectorAll('.reveal-item').forEach(el => {
      observer.observe(el);
    });
  }

  // =========================================================================
  // LAYOUT & BUTTON OVERLAP FIXES (Floating WhatsApp & Portfolio Badges)
  // =========================================================================
  function initLayoutOverlapFixes() {
    if (!document.getElementById('hicham-layout-fixes')) {
      const style = document.createElement('style');
      style.id = 'hicham-layout-fixes';
      style.textContent = `
        .whatsapp-float {
          bottom: 18px !important;
          right: 18px !important;
          padding: 10px 16px !important;
          font-size: 0.85rem !important;
          gap: 8px !important;
          transition: opacity 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease !important;
        }
        html[dir="rtl"] .whatsapp-float {
          right: auto !important;
          left: 18px !important;
        }
        .whatsapp-float.whatsapp-float--hidden {
          opacity: 0 !important;
          pointer-events: none !important;
          transform: translateY(14px) !important;
        }
        @media (max-width: 640px) {
          .whatsapp-float {
            bottom: 14px !important;
            right: 14px !important;
            padding: 10px 12px !important;
          }
          html[dir="rtl"] .whatsapp-float {
            right: auto !important;
            left: 14px !important;
          }
        }
        /* Compact corner badges on portfolio cards so they don't cover UI headers/Arabic text */
        #case-studies-grid article .relative > span.absolute.top-4,
        #portfolio-grid article .relative > span.absolute.top-4 {
          top: 0.65rem !important;
          right: 0.65rem !important;
          padding: 0.25rem 0.65rem !important;
          font-size: 10px !important;
          line-height: 1.25 !important;
          background-color: rgba(10, 10, 10, 0.88) !important;
          border: 1px solid rgba(255, 255, 255, 0.14) !important;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45) !important;
        }
        html[dir="rtl"] #case-studies-grid article .relative > span.absolute.top-4,
        html[dir="rtl"] #portfolio-grid article .relative > span.absolute.top-4 {
          right: auto !important;
          left: 0.65rem !important;
        }
      `;
      document.head.appendChild(style);
    }

    // Remove "Canva" / "Canva Pro" tool card and adjust grid from 7 to 6 columns
    document.querySelectorAll('span').forEach(el => {
      const txt = el.textContent.trim();
      if (txt === 'Canva Pro' || txt === 'Canva') {
        const card = el.closest('.card-hover');
        const grid = card ? card.parentElement : null;
        if (card) card.remove();
        if (grid && grid.classList.contains('md:grid-cols-7')) {
          grid.classList.remove('md:grid-cols-7');
          grid.classList.add('md:grid-cols-6');
        }
      }
    });


    // Replace "Fi" and "Dv" text badges with SVG logos (Figma & DaVinci Resolve)
    const figmaSvg = `
      <svg class="w-4 h-5 shrink-0" viewBox="0 0 200 300" aria-hidden="true">
        <path fill="#0acf83" d="M50 300c27.6 0 50-22.4 50-50v-50H50c-27.6 0-50 22.4-50 50s22.4 50 50 50z"/>
        <path fill="#a259ff" d="M0 150c0-27.6 22.4-50 50-50h50v100H50c-27.6 0-50-22.4-50-50z"/>
        <path fill="#f24e1e" d="M0 50C0 22.4 22.4 0 50 0h50v100H50C22.4 100 0 77.6 0 50z"/>
        <path fill="#ff7262" d="M100 0h50c27.6 0 50 22.4 50 50s-22.4 50-50 50h-50V0z"/>
        <path fill="#1abcfe" d="M200 150c0 27.6-22.4 50-50 50s-50-22.4-50-50 22.4-50 50-50 50 22.4 50 50z"/>
      </svg>`;

    const davinciSvg = `
      <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <g fill="#FBBF24">
          <path d="M12 10.6c-.45 0-2.6-2.4-2.6-4.5a2.6 2.6 0 0 1 5.2 0c0 2.1-2.15 4.5-2.6 4.5z"/>
          <path d="M12 10.6c-.45 0-2.6-2.4-2.6-4.5a2.6 2.6 0 0 1 5.2 0c0 2.1-2.15 4.5-2.6 4.5z" transform="rotate(120 12 12)"/>
          <path d="M12 10.6c-.45 0-2.6-2.4-2.6-4.5a2.6 2.6 0 0 1 5.2 0c0 2.1-2.15 4.5-2.6 4.5z" transform="rotate(240 12 12)"/>
        </g>
      </svg>`;

    document.querySelectorAll('.card-hover').forEach(card => {
      const label = card.querySelector('span')?.textContent.trim();
      const iconBox = card.firstElementChild;
      if (!iconBox) return;
      if (label === 'Figma') {
        iconBox.innerHTML = figmaSvg;
      } else if (label === 'DaVinci Resolve') {
        iconBox.innerHTML = davinciSvg;
      }
    });

    const floatBtn = document.querySelector('.whatsapp-float');
    const footer = document.querySelector('footer');
    if (floatBtn && footer) {
      if (window._hichamFooterObserver) {
        window._hichamFooterObserver.disconnect();
      }
      const footerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            floatBtn.classList.add('whatsapp-float--hidden');
          } else {
            floatBtn.classList.remove('whatsapp-float--hidden');
          }
        });
      }, { threshold: 0.05 });

      footerObserver.observe(footer);
      window._hichamFooterObserver = footerObserver;
    }
  }

  // =========================================================================
  // FAQ ACCORDION
  // =========================================================================
  function initFAQ() {
    window.toggleFAQ = function (button) {
      const item = button.closest('.faq-item');
      if (!item) return;

      const isOpen = item.classList.contains('active');

      document.querySelectorAll('.faq-item.active').forEach(openItem => {
        if (openItem !== item) openItem.classList.remove('active');
      });

      if (!isOpen) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    };
  }

  // =========================================================================
  // CONTACT FORM
  // =========================================================================
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name')?.value || "";
      const email = document.getElementById('form-email')?.value || "";
      const phone = document.getElementById('form-phone')?.value || "";
      const service = document.getElementById('form-service')?.value || "";
      const message = document.getElementById('form-message')?.value || "";

      const msg = currentLang === 'fr'
        ? `Bonjour Hicham, je vous contacte depuis votre site web :%0A- Nom : ${name}%0A- Email : ${email}%0A- Tél : ${phone}%0A- Service : ${service}%0A- Projet : ${message}`
        : `السلام عليكم هشام، كنتواصل معك من الموقع الرسمي :%0A- الاسم : ${name}%0A- البريد : ${email}%0A- الهاتف : ${phone}%0A- الخدمة : ${service}%0A- تفاصيل المشروع : ${message}`;

      window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${msg}`, '_blank', 'noopener,noreferrer');
    });
  }

  function updateAllWhatsAppLinks() {
    const generalLinks = document.querySelectorAll('.whatsapp-general-link');
    generalLinks.forEach(link => {
      const msg = currentLang === 'fr'
        ? "Bonjour Hicham, je souhaite réserver une journée de travail créatif à la journée avec Devis et Facture. Quelles sont vos disponibilités ?"
        : "السلام عليكم هشام، باغي نحجز نهار ديال الخدمة مع Devis و Facture. شنو هي الأوقات المتاحة عندك هاد الأسبوع ؟";
      link.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    });
  }

  // =========================================================================
  // ULTRA-SMOOTH MULTI-PAGE TRANSITIONS (PJAX + ANIMATED ACCELERATION)
  // Keeps header & footer rock-solid while seamlessly morphing main content
  // =========================================================================
  let isTransitioning = false;

  function handleLinkClick(e) {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href) return;

    // Skip external protocols, new tabs, anchors, and modifier clicks
    if (
      href.startsWith('#') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('javascript:') ||
      href.includes('wa.me') ||
      link.target === '_blank' ||
      link.hasAttribute('download') ||
      e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0
    ) {
      if (href.startsWith('#') && href.length > 1) {
        const targetEl = document.querySelector(href);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
      return;
    }

    // Parse target URL
    let url;
    try {
      url = new URL(link.href, window.location.href);
    } catch (err) {
      return;
    }

    // Verify same origin if not on file://
    if (url.origin !== window.location.origin && window.location.protocol !== 'file:') {
      return;
    }

    // If pointing to the exact same page & search query
    if (url.pathname === window.location.pathname && url.search === window.location.search) {
      if (url.hash) {
        e.preventDefault();
        const targetEl = document.querySelector(url.hash);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    // Prevent hard browser refresh and trigger smooth transition
    e.preventDefault();
    navigateTo(link.href, true);
  }

  function navigateTo(targetUrl, shouldPushState) {
    if (isTransitioning) return;
    isTransitioning = true;

    // Close mobile menu if opened
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
      mobileMenu.classList.add('hidden');
    }

    const main = document.querySelector('main');

    if (main) {
      main.classList.remove('page-transition-in');
      main.classList.add('page-transition-out');
    }

    // Fallback for file:// protocol where local fetch is restricted by browser security policies
    if (window.location.protocol === 'file:') {
      setTimeout(() => {
        window.location.href = targetUrl;
      }, 180);
      return;
    }

    fetch(targetUrl)
      .then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(html => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        const newMain = doc.querySelector('main');
        if (!newMain) {
          window.location.href = targetUrl;
          return;
        }

        setTimeout(() => {
          document.title = doc.title;

          if (shouldPushState) {
            window.history.pushState({ url: targetUrl }, '', targetUrl);
          }

          // Sync header and footer to maintain valid relative paths across directories (e.g. /blog/)
          const currentHeader = document.querySelector('header');
          const newHeader = doc.querySelector('header');
          if (currentHeader && newHeader) {
            currentHeader.innerHTML = newHeader.innerHTML;
          }

          const currentFooter = document.querySelector('footer');
          const newFooter = doc.querySelector('footer');
          if (currentFooter && newFooter) {
            currentFooter.innerHTML = newFooter.innerHTML;
          }

          // Seamlessly swap main content
          if (main) {
            main.innerHTML = newMain.innerHTML;
            main.className = newMain.className;
          }

          // Re-initialize all interactive modules for the new content
          initLanguage();
          highlightActivePageNav();
          fixFooterSocialIcons();
          fixPaymentBankBadges();
          initLayoutOverlapFixes();
          initScrollObserver();
          initCalculator();
          initFAQ();
          initContactForm();
          initSliders();
          updateAllWhatsAppLinks();
          fixPaymentBankBadges();
          if (typeof window.initAudit === 'function' && document.getElementById('audit-questions-view')) {
            window.initAudit();
          }
          if (typeof window.resetGameToStart === 'function' && document.getElementById('cr-intro-view')) {
            window.resetGameToStart();
          }

          // Scroll to targeted anchor or top of the page
          const urlObj = new URL(targetUrl, window.location.href);
          if (urlObj.hash) {
            const targetEl = document.querySelector(urlObj.hash);
            if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
            else window.scrollTo({ top: 0, behavior: 'instant' });
          } else {
            window.scrollTo({ top: 0, behavior: 'instant' });
          }

          // Animate new content in with smooth glide
          if (main) {
            main.classList.remove('page-transition-out');
            main.classList.add('page-transition-in');
          }

          if (typeof finishProgressBar === 'function') {
            finishProgressBar();
          }
          isTransitioning = false;
        }, 180);
      })
      .catch(err => {
        console.warn('Seamless transition fallback to direct navigation:', err);
        setTimeout(() => {
          window.location.href = targetUrl;
        }, 160);
      });
  }

  // =========================================================================
  // REEL & VIDEO PLAYER MODAL (FOR ALL 3 PORTFOLIO PROJECTS)
  // =========================================================================
  const reelModalData = {
    reels: {
      badge: { fr: "REELS & COULISSES MONTAGE IA", darija: "ريلز وكواليس المونتاج بالذكاء الاصطناعي" },
      title: { fr: "Spot Promotionnel & Reels — Baklawa.ma", darija: "سبوت ترويجي وريلز بالذكاء الاصطناعي — Baklawa.ma" },
      desc: { 
        fr: "Production et montage vidéo vertical 9:16 optimisé pour l'e-commerce et les conversions publicitaires (TikTok & Meta Ads).",
        darija: "إنتاج ومونتاج فيديو عمودي بمقاس 9:16 مخصص للتجارة الإلكترونية ومدروس لمضاعفة المبيعات فـ تيك توك وإنستغرام."
      },
      poster: "assets/images/reels.jpg",
      videoSrc: "assets/videos/video-rentech.mp4"
    },
    social: {
      badge: { fr: "CAMPAGNE SOCIAL MEDIA & CAROUSELS", darija: "حملة إعلانية وبوستات وكاروسيل" },
      title: { fr: "Campagne Social Media — Nihao Brand", darija: "حملة إعلانية متكاملة — Nihao Brand" },
      desc: {
        fr: "Création de carrousels pédagogiques et de visuels percutants ayant généré un engagement record sur le marché marocain.",
        darija: "تصميم بوستات وكاروسيل احترافي متناسق حقق تفاعلاً قياسياً ومبيعات قوية فالسوق المغربي."
      },
      poster: "assets/images/branding.jpg",
      videoSrc: ""
    },
    brandbook: {
      badge: { fr: "BRAND GUIDELINES & IDENTITÉ VISUELLE", darija: "دليل الهوية البصرية ودستور المعايير" },
      title: { fr: "Livre d'Identité Complète — Logistocean", darija: "كتاب الهوية البصرية ودليل المعايير — Logistocean" },
      desc: {
        fr: "Système d'identité institutionnelle complet : logotype, palette chromatique, typographies corporatives et règles d'usage.",
        darija: "دليل هوية مؤسساتية متكامل يضم الشعار الرسمي، كودات الألوان، الخطوط وتطبيقات المطبوعات والواجهات."
      },
      poster: "assets/images/studio.jpg",
      videoSrc: ""
    }
  };

  window.openReelModal = function (key) {
    const data = reelModalData[key] || reelModalData.reels;
    const modal = document.getElementById('reel-modal');
    if (!modal) return;

    const lang = currentLang === 'fr' ? 'fr' : 'darija';

    const bBadge = document.getElementById('reel-modal-badge');
    const mTitle = document.getElementById('reel-modal-title');
    const mDesc = document.getElementById('reel-modal-desc');
    const mVideo = document.getElementById('reel-modal-video');
    const mSource = document.getElementById('reel-modal-source');
    const waLink = document.getElementById('reel-modal-whatsapp');

    if (bBadge) bBadge.innerText = data.badge[lang];
    if (mTitle) mTitle.innerText = data.title[lang];
    if (mDesc) mDesc.innerText = data.desc[lang];
    if (mVideo) {
      mVideo.poster = data.poster;
      if (mSource) mSource.src = data.videoSrc;
      mVideo.load();
      mVideo.play().catch(err => console.log('Autoplay prevented:', err));
    }
    if (waLink) {
      const msg = lang === 'fr'
        ? `Bonjour Hicham, j'ai vu votre réalisation [${data.title.fr}] et je souhaite commander un projet similaire avec Devis et Facture.`
        : `السلام عليكم هشام، شفت مشروع [${data.title.darija}] وباغي نطلب خدمة مماثلة مع Devis و Facture.`;
      waLink.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    }

    modal.classList.remove('hidden');
  };

  window.closeReelModal = function () {
    const modal = document.getElementById('reel-modal');
    if (modal) {
      const video = document.getElementById('reel-modal-video');
      if (video) {
        video.pause();
        video.currentTime = 0; // Rewinds video to start
      }
      modal.classList.add('hidden');
    }
  };
  
  // =========================================================================
  // CERTIFICATE IMAGE DOWNLOAD (HTML2CANVAS + NATIVE CANVAS FALLBACK)
  // =========================================================================
  window.downloadCertificateImage = function (cardId, filename) {
    const card = document.getElementById(cardId);
    if (!card) return;

    const btn = window.event ? window.event.currentTarget : null;
    const originalText = btn ? btn.innerHTML : "";
    if (btn) btn.innerHTML = currentLang === 'fr' ? "⏳ Préparation..." : "⏳ جاري التجهيز...";

    function finish() {
      if (btn) btn.innerHTML = originalText;
    }

    if (window.html2canvas) {
      window.html2canvas(card, {
        backgroundColor: '#0D0D0D',
        scale: 2,
        useCORS: true,
        logging: false
      }).then(canvas => {
        const link = document.createElement('a');
        link.download = filename || 'certificat-hichamedd.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        finish();
      }).catch(err => {
        console.warn("html2canvas fallback:", err);
        generateFallbackCertificate(cardId, filename);
        finish();
      });
    } else {
      generateFallbackCertificate(cardId, filename);
      finish();
    }
  };

  function generateFallbackCertificate(cardId, filename) {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');

    const isAudit = cardId.includes('audit');
    const isAr = currentLang === 'darija';

    // Background
    ctx.fillStyle = '#0D0D0D';
    ctx.fillRect(0, 0, 1200, 800);

    // Gold outer border
    ctx.strokeStyle = '#F5B700';
    ctx.lineWidth = 6;
    ctx.strokeRect(30, 30, 1140, 740);

    // Inner dashed gold border
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = 'rgba(245, 183, 0, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(45, 45, 1110, 710);
    ctx.setLineDash([]);

    // Header Top Tag
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F5B700';
    ctx.font = 'bold 18px "Plus Jakarta Sans", "Cairo", sans-serif';
    ctx.fillText(isAr ? 'شهادة تدقيق رسميّة • 2026 •' : 'OFFICIAL CERTIFICATE • 2026 •', 600, 95);

    // Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 36px "Plus Jakarta Sans", "Cairo", sans-serif';
    if (isAudit) {
      ctx.fillText(isAr ? 'شهادة تقييم الهوية المؤسساتية' : 'CERTIFICAT D\'AUDIT DE MARQUE', 600, 155);
    } else {
      ctx.fillText(isAr ? 'مسابقة من سيربح الإبداع؟' : 'CERTIFICAT DE MAÎTRISE CRÉATIVE', 600, 155);
    }

    // Awarded To Label
    ctx.font = '20px "Plus Jakarta Sans", "Cairo", sans-serif';
    ctx.fillStyle = '#9CA3AF';
    if (isAudit) {
      ctx.fillText(isAr ? 'تُمنح هذه الشهادة رسمياً إلى علامة :' : 'Décerné officiellement à la marque :', 600, 220);
    } else {
      ctx.fillText(isAr ? 'تُمنح هذه الشهادة رسمياً إلى المبدع(ة) :' : 'Décerné officiellement au candidat(e) :', 600, 220);
    }

    // Recipient Name
    const nameEl = isAudit ? document.getElementById('cert-company-display') : document.getElementById('cr-cert-player-name');
    const recipientName = nameEl ? nameEl.innerText.trim() : (isAr ? 'المتسابق' : 'Candidat');
    ctx.fillStyle = '#F5B700';
    ctx.font = 'bold 48px "Plus Jakarta Sans", "Cairo", sans-serif';
    ctx.fillText(recipientName, 600, 290);

    // Sub-info (Founder name for audit, specialty for challenge)
    ctx.font = '20px "Plus Jakarta Sans", "Cairo", sans-serif';
    ctx.fillStyle = '#D1D5DB';
    if (isAudit) {
      const fEl = document.getElementById('cert-founder-display');
      const fName = fEl ? fEl.innerText.trim() : '';
      if (fName) {
        ctx.fillText(isAr ? 'بإشراف المدير(ة) : ' + fName : 'Direction : ' + fName, 600, 345);
      }
    } else {
      const sEl = document.getElementById('cr-cert-spec');
      const sName = sEl ? sEl.innerText.trim() : '';
      if (sName) {
        ctx.fillText(isAr ? 'تخصص : ' + sName : 'Spécialité : ' + sName, 600, 345);
      }
    }

    // Exact Score Percentage
    let scorePct = '0%';
    let fractionText = '';
    if (isAudit) {
      const pEl = document.getElementById('cert-pct-display');
      scorePct = pEl ? pEl.innerText.trim() : '0%';
    } else {
      const pEl = document.getElementById('cr-cert-pct');
      const fEl = document.getElementById('cr-cert-correct-fraction');
      scorePct = pEl ? pEl.innerText.trim() : '0%';
      fractionText = fEl ? fEl.innerText.trim() : '';
    }

    ctx.fillStyle = '#10B981';
    ctx.font = 'bold 42px "JetBrains Mono", monospace';
    const displayScore = fractionText ? (scorePct + ' (' + fractionText + ')') : scorePct;
    ctx.fillText(isAr ? 'النتيجة المحققة : ' + displayScore : 'SCORE OFFICIEL : ' + displayScore, 600, 440);

    // Rank / Status badge
    const badgeEl = isAudit ? document.getElementById('cert-badge-display') : document.getElementById('cr-cert-rank');
    const badgeVal = badgeEl ? badgeEl.innerText.trim() : '';
    if (badgeVal) {
      ctx.fillStyle = '#FBBF24';
      ctx.font = 'bold 22px "Plus Jakarta Sans", "Cairo", sans-serif';
      ctx.fillText(badgeVal, 600, 500);
    }

    // Divider Line
    ctx.strokeStyle = '#2A2A2A';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(100, 620);
    ctx.lineTo(1100, 620);
    ctx.stroke();

    // Footer Left (Signatory)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#F5B700';
    ctx.font = 'bold 20px "Plus Jakarta Sans", "Cairo", sans-serif';
    ctx.fillText('Hicham Eddarhmoumi', 100, 665);
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '15px "Plus Jakarta Sans", "Cairo", sans-serif';
    ctx.fillText(isAr ? 'Senior Designer & Video Editor • Devis & Facture' : 'Senior Designer & Video Editor • Devis & Facture Légale', 100, 695);

    // Footer Right (Date & Verification)
    ctx.textAlign = 'right';
    const dateEl = isAudit ? document.getElementById('cert-date-display') : document.getElementById('cr-cert-date');
    const dateStr = dateEl ? dateEl.innerText.trim() : new Date().toLocaleDateString('fr-FR');
    ctx.fillStyle = '#F5B700';
    ctx.font = 'bold 20px "Plus Jakarta Sans", "Cairo", sans-serif';
    ctx.fillText(dateStr, 1100, 665);
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '15px "Plus Jakarta Sans", "Cairo", sans-serif';
    ctx.fillText('Vérifié : hichamedd.com', 1100, 695);

    // Download PNG
    const a = document.createElement('a');
    a.download = filename || 'certificat-hichamedd.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
  }

  // =========================================================================
  // POSTS & CAROUSEL IMAGE GALLERY
  // =========================================================================
  // حط هنا أسماء الصور لي عندك فـ مجلد assets/images/posts/
  const postGalleryImages = [
    "assets/images/posts/image1.webp",
    "assets/images/posts/image2.webp",
    "assets/images/posts/image3.webp",
    "assets/images/posts/image4.webp",
    "assets/images/posts/image5.webp",
    "assets/images/posts/image6.webp",
    "assets/images/posts/image7.webp",
    "assets/images/posts/image8.webp",
    "assets/images/posts/image9.webp",
    "assets/images/posts/image10.webp",
    "assets/images/posts/image11.webp",
    "assets/images/posts/image12.webp",
    "assets/images/posts/image13.webp",
    "assets/images/posts/image14.webp",
    "assets/images/posts/image15.webp",
    "assets/images/posts/image16.webp",
    "assets/images/posts/image17.webp",
    "assets/images/posts/image18.webp",
    "assets/images/posts/image19.webp",
    "assets/images/posts/image20.webp",
    "assets/images/posts/image21.webp",
    "assets/images/posts/image22.webp",
    "assets/images/posts/image23.webp",
    "assets/images/posts/image24.webp",
    "assets/images/posts/image25.webp"
  ];

  let currentGalleryIndex = 0;

  window.openPostsGallery = function () {
    const modal = document.getElementById('posts-gallery-modal');
    if (!modal) return;
    currentGalleryIndex = 0;
    updateGalleryView();
    modal.classList.remove('hidden');
  };

  window.closePostsGallery = function () {
    const modal = document.getElementById('posts-gallery-modal');
    if (modal) modal.classList.add('hidden');
  };

  window.nextGalleryImage = function () {
    currentGalleryIndex = (currentGalleryIndex + 1) % postGalleryImages.length;
    updateGalleryView();
  };

  window.prevGalleryImage = function () {
    currentGalleryIndex = (currentGalleryIndex - 1 + postGalleryImages.length) % postGalleryImages.length;
    updateGalleryView();
  };

  function updateGalleryView() {
    const img = document.getElementById('gallery-current-img');
    const counter = document.getElementById('gallery-counter');
    const dotsContainer = document.getElementById('gallery-dots');

    if (img) {
      img.style.opacity = '0.3';
      setTimeout(() => {
        img.src = postGalleryImages[currentGalleryIndex];
        img.style.opacity = '1';
      }, 150);
    }

    if (counter) {
      counter.innerText = currentLang === 'fr'
        ? `Post ${currentGalleryIndex + 1} sur ${postGalleryImages.length}`
        : `بوست ${currentGalleryIndex + 1} من ${postGalleryImages.length}`;
    }

    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      postGalleryImages.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = idx === currentGalleryIndex
          ? 'w-6 h-2 rounded-full bg-brand-gold transition-all'
          : 'w-2 h-2 rounded-full bg-brand-border hover:bg-gray-400 transition-all';
        dot.onclick = () => {
          currentGalleryIndex = idx;
          updateGalleryView();
        };
        dotsContainer.appendChild(dot);
      });
    }
  }

  // =========================================================================
  // FULLSCREEN IMAGE ZOOM (100% LIGHTBOX)
  // =========================================================================
  window.openFullscreenImage = function () {
    const currentImg = document.getElementById('gallery-current-img');
    const fsModal = document.getElementById('gallery-fullscreen-lightbox');
    const fsImg = document.getElementById('gallery-fullscreen-img');

    if (currentImg && fsModal && fsImg) {
      fsImg.src = currentImg.src;
      fsModal.classList.remove('hidden');
    }
  };

  window.closeFullscreenImage = function () {
    const fsModal = document.getElementById('gallery-fullscreen-lightbox');
    if (fsModal) fsModal.classList.add('hidden');
  };

  // إغلاق التكبير بزر Escape فـ الكيبورد
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeFullscreenImage();
    }
  });

  // =========================================================================
  // BRANDBOOK WIDE SLIDER (12 SLIDES)
  // =========================================================================
  const brandbookGalleryImages = [
    "assets/images/logistocean/img1.webp",
    "assets/images/logistocean/img2.webp",
    "assets/images/logistocean/img3.webp",
    "assets/images/logistocean/img4.webp",
    "assets/images/logistocean/img5.webp",
    "assets/images/logistocean/img6.webp",
    "assets/images/logistocean/img7.webp",
    "assets/images/logistocean/img8.webp",
    "assets/images/logistocean/img9.webp",
    "assets/images/logistocean/img10.webp",
    "assets/images/logistocean/img11.webp",
    "assets/images/logistocean/img12.webp"
  ];

  window.openBrandbookModal = function () {
    const modal = document.getElementById('brandbook-modal');
    if (!modal) return;
    currentBrandbookIndex = 0;
    updateBrandbookView();
    modal.classList.remove('hidden');
  };

  window.closeBrandbookModal = function () {
    const modal = document.getElementById('brandbook-modal');
    if (modal) modal.classList.add('hidden');
  };

  window.nextBrandbookSlide = function () {
    currentBrandbookIndex = (currentBrandbookIndex + 1) % brandbookGalleryImages.length;
    updateBrandbookView();
  };

  window.prevBrandbookSlide = function () {
    currentBrandbookIndex = (currentBrandbookIndex - 1 + brandbookGalleryImages.length) % brandbookGalleryImages.length;
    updateBrandbookView();
  };

  function updateBrandbookView() {
    const img = document.getElementById('brandbook-current-img');
    const counter = document.getElementById('brandbook-counter');
    const dotsContainer = document.getElementById('brandbook-dots');

    if (img) {
      img.style.opacity = '0.3';
      setTimeout(() => {
        img.src = brandbookGalleryImages[currentBrandbookIndex];
        img.style.opacity = '1';
      }, 150);
    }

    if (counter) {
      counter.innerText = currentLang === 'fr'
        ? `Slide ${currentBrandbookIndex + 1} sur ${brandbookGalleryImages.length}`
        : `سلايد ${currentBrandbookIndex + 1} من ${brandbookGalleryImages.length}`;
    }

    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      brandbookGalleryImages.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = idx === currentBrandbookIndex
          ? 'px-3 py-1 rounded-lg bg-brand-gold text-black font-extrabold text-xs shadow-md shadow-brand-gold/20'
          : 'px-3 py-1 rounded-lg bg-brand-surface border border-brand-border text-gray-400 hover:text-white text-xs font-semibold';
        dot.innerText = idx + 1;
        dot.onclick = () => {
          currentBrandbookIndex = idx;
          updateBrandbookView();
        };
        dotsContainer.appendChild(dot);
      });
    }
  }

  // =========================================================================
  // UNIFIED FOOTER SOCIAL ICONS ACROSS ALL 35 PAGES
  // =========================================================================
function fixFooterSocialIcons() {
    const footer = document.querySelector('footer');
    const waLink = document.querySelector('footer a[aria-label="WhatsApp"]');
    const container = waLink ? (waLink.closest('.pt-4') || waLink.parentElement) : null;
    if (!footer || !container) return;

    // Style footer container to match header aesthetic (centered & framed)
    footer.className = "bg-[#0D0D0D]/90 backdrop-blur-md border border-brand-border/60 rounded-2xl py-6 px-4 sm:px-6 lg:px-8 mt-auto mb-4";

    const innerWrapper = footer.firstElementChild;
    if (innerWrapper) {
      innerWrapper.className = "space-y-5";
    }

    // Center footer nav pill & copyright cleanly on both mobile and desktop
    const topRow = innerWrapper ? innerWrapper.firstElementChild : null;
    if (topRow) {
      topRow.className = "flex flex-col items-center justify-center gap-3 text-center";
      const linksGroup = topRow.firstElementChild;
      if (linksGroup) {
        linksGroup.className = "flex flex-wrap items-center justify-center gap-1 bg-brand-surface/80 p-1.5 rounded-2xl sm:rounded-full border border-brand-border max-w-full";
        linksGroup.querySelectorAll('a').forEach(a => {
          a.className = "px-3 py-1.5 rounded-full text-xs font-medium text-gray-300 hover:text-white hover:bg-brand-card/60 transition-all text-center";
        });
      }
      const copyrightBox = topRow.children[1];
      if (copyrightBox) {
        copyrightBox.className = "text-center text-[11px] text-gray-400 pt-1";
      }
    }

    // Static Trusted Brands Strip inside Footer (All Pages)
    if (innerWrapper && !innerWrapper.querySelector('#footer-trusted-brands')) {
      const isDarija = (typeof currentLang !== 'undefined' && currentLang === 'darija') || document.documentElement.dir === 'rtl';
      const brandLogos = [
        { name: "Rentech", src: "https://res.cloudinary.com/qjxzhv6g/image/upload/v1794686053/rentech.webp" },
        { name: "Digital & Creativity", src: "https://res.cloudinary.com/qjxzhv6g/image/upload/digitalandcreativity.webp" },
        { name: "Lafarge Placo", src: "https://res.cloudinary.com/qjxzhv6g/image/upload/laphage-placo.webp" },
        { name: "Ocean Connecting", src: "https://res.cloudinary.com/qjxzhv6g/image/upload/oceanconnecting.webp" },
        { name: "Saint-Gobain", src: "https://res.cloudinary.com/qjxzhv6g/image/upload/saint-gobain.webp" },
        { name: "SehaLink", src: "https://res.cloudinary.com/qjxzhv6g/image/upload/sehalink.webp" },
        { name: "Ulease", src: "https://res.cloudinary.com/qjxzhv6g/image/upload/ulease.webp" },
        { name: "Weber", src: "https://res.cloudinary.com/qjxzhv6g/image/upload/weber.webp" }
      ];

      const brandsDiv = document.createElement('div');
      brandsDiv.id = 'footer-trusted-brands';
      brandsDiv.className = 'pb-5 border-b border-brand-border/40 text-center space-y-3';
      brandsDiv.innerHTML = `
        <p class="text-[11px] font-mono uppercase tracking-widest text-brand-gold/90">
          ${isDarija ? 'شركات وعلامات تعاملت معها' : 'Ils nous ont fait confiance • Références'}
        </p>
        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          ${brandLogos.map(b => `
            <div class="bg-white/95 hover:bg-white rounded-xl px-3 py-2 h-11 flex items-center justify-center border border-white/10 shadow-sm transition-transform duration-200 hover:-translate-y-0.5">
              <img src="${b.src}" alt="${b.name}" loading="lazy" class="max-h-7 w-auto object-contain" />
            </div>
          `).join('')}
        </div>
      `;
      innerWrapper.prepend(brandsDiv);
    }



    // Style social icons inside a matching centered pill
    container.className = "pt-4 border-t border-brand-border/40 flex items-center justify-center";
    const btnClass = "w-8 h-8 rounded-full bg-brand-card/60 hover:bg-brand-gold hover:text-black text-gray-300 border border-transparent hover:border-brand-gold flex items-center justify-center transition-all duration-300 hover:scale-105";

    container.innerHTML = `
      <div class="flex items-center justify-center flex-wrap gap-1.5 bg-brand-surface/80 p-1.5 rounded-2xl sm:rounded-full border border-brand-border">
        <a href="https://www.facebook.com/profile.php?id=61592426761611" target="_blank" rel="noopener noreferrer" class="${btnClass}" aria-label="Facebook" title="Facebook">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
        </a>
        <a href="https://youtube.com/@hixamed" target="_blank" rel="noopener noreferrer" class="${btnClass}" aria-label="YouTube" title="YouTube">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
        </a>
        <a href="https://www.instagram.com/hixam.ed" target="_blank" rel="noopener noreferrer" class="${btnClass}" aria-label="Instagram" title="Instagram">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
        </a>
        <a href="https://www.behance.net/hichamedd" target="_blank" rel="noopener noreferrer" class="${btnClass}" aria-label="Behance" title="Behance">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.25-1.91.25H0V4.503h6.938zM6.5 10.625c.635 0 1.156-.15 1.563-.45.406-.3.61-.79.61-1.47 0-.38-.07-.69-.208-.93-.14-.24-.324-.42-.556-.56-.23-.13-.496-.22-.795-.27-.3-.05-.606-.07-.92-.07H3.312v3.75H6.5zm.156 6.25c.35 0 .68-.03.99-.1.31-.07.58-.18.81-.33.23-.15.41-.36.55-.62.14-.26.208-.59.208-.99 0-.77-.216-1.32-.648-1.65-.433-.33-1.007-.5-1.72-.5H3.313v4.19h3.343zM15.406 6.875h5.625V5.312h-5.625v1.563zm2.906 1.813c.833 0 1.56.15 2.18.45.62.3 1.135.71 1.545 1.22.41.51.718 1.1.922 1.77.204.67.306 1.39.306 2.15v.66h-7.28c.04.88.287 1.56.742 2.04.455.48 1.078.72 1.87.72.58 0 1.08-.14 1.5-.42.42-.28.69-.64.81-1.08h2.312c-.34 1.04-.91 1.82-1.71 2.33-.8.51-1.77.77-2.91.77-.885 0-1.67-.14-2.356-.42-.686-.28-1.26-.67-1.723-1.17-.46-.5-.813-1.09-1.055-1.78-.242-.69-.363-1.45-.363-2.28 0-.81.125-1.56.375-2.25.25-.69.605-1.29 1.066-1.79.46-.5 1.022-.89 1.684-1.17.66-.28 1.404-.42 2.226-.42zm1.89 4.53c-.09-.74-.344-1.33-.762-1.77-.418-.44-.978-.66-1.68-.66-.42 0-.79.07-1.11.21-.32.14-.59.33-.81.57-.22.24-.39.52-.51.84-.12.32-.19.66-.21 1.01h5.082z"/></svg>
        </a>
        <a href="https://www.linkedin.com/in/hichameddarhmoumi/" target="_blank" rel="noopener noreferrer" class="${btnClass}" aria-label="LinkedIn" title="LinkedIn">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
        </a>
        <a href="https://contra.com/hicham_eddarhmoumi_eonzboqv/work?r=hicham_eddarhmoumi_eonzboqv" target="_blank" rel="noopener noreferrer" class="${btnClass}" aria-label="Contra" title="Contra">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"/></svg>
        </a>
        <a href="https://wa.me/212653342503" target="_blank" rel="noopener noreferrer" class="${btnClass}" aria-label="WhatsApp" title="WhatsApp">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.031 2C6.504 2 2.023 6.481 2.023 12.008c0 1.764.462 3.485 1.338 5.002L2 22l5.114-1.341a9.978 9.978 0 0 0 4.917 1.29h.004c5.526 0 10.008-4.481 10.008-10.008C22.043 6.481 17.558 2 12.031 2zm5.825 14.234c-.246.692-1.434 1.324-1.992 1.406-.514.076-1.164.108-1.878-.118-.433-.138-.988-.321-1.698-.628-2.989-1.291-4.941-4.301-5.091-4.5-.15-.199-1.217-1.618-1.217-3.087 0-1.469.77-2.19 1.043-2.488.273-.298.595-.373.794-.373.199 0 .398.002.572.01.183.009.429-.07.671.512.248.597.844 2.063.918 2.212.075.149.124.323.025.522-.099.199-.149.323-.298.497-.149.174-.313.389-.447.522-.149.149-.304.31-.131.608.174.298.773 1.275 1.66 2.066 1.14 1.016 2.101 1.331 2.399 1.48.298.149.472.124.646-.075.174-.199.745-.87.944-1.168.199-.298.398-.248.671-.149.273.099 1.737.82 2.035.969.298.149.497.224.571.348.075.124.075.721-.171 1.413z"/></svg>
        </a>
        <a href="mailto:heddarhmoumi@gmail.com" class="${btnClass}" aria-label="Email" title="Email">
          <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
        </a>
      </div>
    `;
  }

function fixPaymentBankBadges() {
    // حذف بطاقة Attijariwafa bank وتوسيع بطاقة CIH BANK
    document.querySelectorAll('.bank-badge').forEach(badge => {
      if (badge.textContent.includes('Attijariwafa') || badge.querySelector('[data-i18n="contact.bank_attijari_name"]')) {
        const gridParent = badge.parentElement;
        badge.remove();
        if (gridParent) {
          gridParent.classList.remove('sm:grid-cols-2');
          gridParent.classList.add('grid-cols-1');
        }
      }
    });

    // توحيد النص فـ الصفحة الرئيسية والشروط القانونية (CIH Bank فقط)
    document.querySelectorAll('[data-i18n="security.p2_desc"], [data-i18n="legal.terms_p4"]').forEach(el => {
      el.innerHTML = el.innerHTML
        .replace(/\s*ou Attijariwafa bank/gi, '')
        .replace(/\s*أو Attijariwafa bank/gi, '')
        .replace(/\s*\/\s*Attijariwafa bank/gi, '');
    });
  }

})();