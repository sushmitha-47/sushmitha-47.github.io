/**
 * Portfolio JavaScript — Vasantha Sai Sushmitha
 * Lightweight, zero-dependency, accessible vanilla JS
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initScrollSpy();
  initClipboard();
  initSkillFilters();
  initSentimentDemo();
  initContactForm();
  initCurrentYear();
});

/* ==========================================================================
   1. Theme Toggle (Dark / Light Mode)
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;

  // Retrieve saved preference or system preference
  const savedTheme = localStorage.getItem('portfolio-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const currentTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  htmlRoot.setAttribute('data-theme', currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = htmlRoot.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      htmlRoot.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
    });
  }
}

/* ==========================================================================
   2. Mobile Navigation Toggle
   ========================================================================== */
function initMobileNav() {
  const mobileToggleBtn = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!mobileToggleBtn || !navMenu) return;

  mobileToggleBtn.addEventListener('click', () => {
    const isExpanded = mobileToggleBtn.getAttribute('aria-expanded') === 'true';
    mobileToggleBtn.setAttribute('aria-expanded', !isExpanded);
    navMenu.classList.toggle('mobile-open');
  });

  // Close nav on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('mobile-open')) {
        navMenu.classList.remove('mobile-open');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Close nav when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !mobileToggleBtn.contains(e.target) && navMenu.classList.contains('mobile-open')) {
      navMenu.classList.remove('mobile-open');
      mobileToggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ==========================================================================
   3. ScrollSpy Active Section Highlighting
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveLink() {
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
}

/* ==========================================================================
   4. One-Click Clipboard Copy with Toast
   ========================================================================== */
function initClipboard() {
  const copyBtn = document.getElementById('copy-email-btn');
  const emailText = 'smartsushmitha1219@gmail.com';
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    toast.setAttribute('aria-hidden', 'false');

    setTimeout(() => {
      toast.classList.remove('show');
      toast.setAttribute('aria-hidden', 'true');
    }, 2800);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(emailText);
        } else {
          // Fallback
          const tempInput = document.createElement('input');
          tempInput.value = emailText;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        showToast('Email address copied to clipboard!');
      } catch (err) {
        showToast('smartsushmitha1219@gmail.com');
      }
    });
  }
}

/* ==========================================================================
   5. Interactive Skill Categories Filter
   ========================================================================== */
function initSkillFilters() {
  const filterBtns = document.querySelectorAll('.skill-filter-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  if (!filterBtns.length || !skillCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   6. Amazon Review Sentiment Classifier Playground / Demo
   ========================================================================== */
function initSentimentDemo() {
  const reviewInput = document.getElementById('review-input');
  const analyzeBtn = document.getElementById('analyze-btn');
  const clearBtn = document.getElementById('clear-btn');
  const presetBtns = document.querySelectorAll('.btn-preset');

  const sentimentBadge = document.getElementById('sentiment-badge');
  const ratingEstimate = document.getElementById('rating-estimate');
  const posPct = document.getElementById('pos-pct');
  const neuPct = document.getElementById('neu-pct');
  const negPct = document.getElementById('neg-pct');
  const posFill = document.getElementById('pos-fill');
  const neuFill = document.getElementById('neu-fill');
  const negFill = document.getElementById('neg-fill');
  const keywordTags = document.getElementById('keyword-tags');

  // Lexicon for demo simulation
  const positiveLexicon = [
    'good', 'great', 'fantastic', 'excellent', 'amazing', 'stunning', 'superb',
    'love', 'best', 'recommended', 'fast', 'smooth', 'crisp', 'clear', 'impressive',
    'flawless', 'satisfied', 'pleased', 'solid', 'durable', 'value', 'happy', 'decent'
  ];

  const negativeLexicon = [
    'bad', 'poor', 'terrible', 'horrible', 'worst', 'awful', 'overheats', 'heat',
    'lag', 'laggy', 'slow', 'defective', 'broken', 'refused', 'useless', 'disappointing',
    'crash', 'glitch', 'drain', 'drains', 'cheap', 'unusable', 'waste', 'issue', 'problem'
  ];

  const domainKeywords = ['battery', 'camera', 'screen', 'display', 'phone', 'device', 'support', 'audio', 'speaker', 'charging'];

  function runAnalysis(text) {
    if (!text || text.trim() === '') {
      text = 'Decent phone with basic features.';
    }

    const tokens = text.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
    let posScore = 0;
    let negScore = 0;
    let neuScore = 0;
    const extractedKeywords = [];

    tokens.forEach(tok => {
      if (positiveLexicon.includes(tok)) {
        posScore += 2;
        extractedKeywords.push({ word: tok, type: 'pos' });
      } else if (negativeLexicon.includes(tok)) {
        negScore += 2;
        extractedKeywords.push({ word: tok, type: 'neg' });
      } else if (domainKeywords.includes(tok)) {
        neuScore += 1;
        extractedKeywords.push({ word: tok, type: 'neu' });
      }
    });

    const total = posScore + negScore + (neuScore || 1);
    let pPct = Math.round((posScore / (total || 1)) * 100);
    let nPct = Math.round((negScore / (total || 1)) * 100);
    let uPct = 100 - (pPct + nPct);

    // Adjust boundaries
    if (posScore > negScore && posScore >= 2) {
      pPct = Math.max(65, pPct);
      nPct = Math.min(10, nPct);
      uPct = 100 - (pPct + nPct);
      
      sentimentBadge.className = 'sentiment-badge badge-positive';
      sentimentBadge.textContent = 'Positive Sentiment';
      ratingEstimate.textContent = pPct > 80 ? '★ 5 / 5 Rating' : '★ 4 / 5 Rating';
    } else if (negScore > posScore && negScore >= 2) {
      nPct = Math.max(70, nPct);
      pPct = Math.min(8, pPct);
      uPct = 100 - (pPct + nPct);

      sentimentBadge.className = 'sentiment-badge badge-negative';
      sentimentBadge.textContent = 'Negative Sentiment';
      ratingEstimate.textContent = nPct > 80 ? '★ 1 / 5 Rating' : '★ 2 / 5 Rating';
    } else {
      uPct = Math.max(60, uPct);
      pPct = Math.round((100 - uPct) / 2);
      nPct = 100 - uPct - pPct;

      sentimentBadge.className = 'sentiment-badge badge-neutral';
      sentimentBadge.textContent = 'Neutral Sentiment';
      ratingEstimate.textContent = '★ 3 / 5 Rating';
    }

    // Update UI numbers & meters
    posPct.textContent = `${pPct}%`;
    neuPct.textContent = `${uPct}%`;
    negPct.textContent = `${nPct}%`;

    posFill.style.width = `${pPct}%`;
    neuFill.style.width = `${uPct}%`;
    negFill.style.width = `${nPct}%`;

    // Render keyword tokens
    if (extractedKeywords.length > 0) {
      keywordTags.innerHTML = extractedKeywords.slice(0, 6).map(k => {
        const cls = k.type === 'pos' ? 'kw-pos' : (k.type === 'neg' ? 'kw-neg' : 'kw-neutral');
        return `<span class="kw-pill ${cls}">${k.word}</span>`;
      }).join('');
    } else {
      keywordTags.innerHTML = '<span class="kw-pill kw-neutral">standard text features</span>';
    }
  }

  if (analyzeBtn && reviewInput) {
    analyzeBtn.addEventListener('click', () => {
      runAnalysis(reviewInput.value);
    });

    clearBtn.addEventListener('click', () => {
      reviewInput.value = '';
      reviewInput.focus();
    });

    presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const sampleText = btn.getAttribute('data-text');
        reviewInput.value = sampleText;
        runAnalysis(sampleText);
      });
    });

    // Run initial analysis
    runAnalysis(reviewInput.value);
  }
}

/* ==========================================================================
   7. Contact Form Mailto Handler
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim() || 'Software Engineer / Python Developer Opportunity';
    const message = document.getElementById('form-message').value.trim();

    const bodyText = encodeURIComponent(`From: ${name} (${email})

Message:
${message}`);
    const mailtoUrl = `mailto:smartsushmitha1219@gmail.com?subject=${encodeURIComponent(subject)}&body=${bodyText}`;

    window.location.href = mailtoUrl;

    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (toast && toastMsg) {
      toastMsg.textContent = 'Opening your email client to send message...';
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3500);
    }
  });
}

/* ==========================================================================
   8. Dynamic Footer Year
   ========================================================================== */
function initCurrentYear() {
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}
