/* ============================================================
   EMERG — EDITABLE SITE CONTENT
   ------------------------------------------------------------
   Photo badalne ke liye:
     1. Nayi photo  public/assets/  folder me daalo (jaise assets/studio/my-photo.webp)
     2. Neeche us item ka  src  badal do
     3. alt  me photo ka chhota description likho (SEO + accessibility)

   Gallery me jitne items rakhoge utni slides banengi (add/remove kar sakte ho).
   Reel add karne ke liye  reels  list me { url, client } add karo.
   "Work We've Done" ke case study cards seedhe index.html me hain.
   ============================================================ */

window.EMERG_CONTENT = {
  instagram: 'https://www.instagram.com/emerg_jabalpur/',

  /* "The Studio in Action" — photo slider */
  gallery: [
    { src: 'assets/studio/ideation-art-direction.webp', alt: 'Minimal studio desk with keyboard, mouse and a Now or Never print', badge: 'Creative Studio', title: 'Ideation & Art Direction' },
    { src: 'assets/studio/high-impact-visual-content.webp', alt: 'EMERG editor cutting a video timeline on a dual-screen setup', badge: 'Media Studio', title: 'High-Impact Visual Content' },
    { src: 'assets/studio/architecture-digital-blueprint.webp', alt: 'AI assistant interface on screen during digital planning', badge: 'Strategy', title: 'Architecture & Digital Blueprint' },
    { src: 'assets/studio/precision-delivery-scaling.webp', alt: 'EMERG team members working at their desks in the studio', badge: 'Execution', title: 'Precision Delivery & Scaling' },
    { src: 'assets/studio/cross-functional-innovation.webp', alt: 'Two EMERG team members reviewing campaign notes together', badge: 'Growth', title: 'Cross-Functional Innovation' },
  ],

  /* "Selected Social Work" — Instagram reels */
  reels: [
    {
      url: 'https://www.instagram.com/reel/DbKU1SMqhsH/',
      client: 'Samdariya Public School',
      title: 'Campus Story & Admissions Reel',
      poster: 'assets/reels/samdariya-reel.webp',
    },
    {
      url: 'https://www.instagram.com/reel/DXWDUiKtWlV/',
      client: 'Sarvarth · Jabalpur',
      title: 'Location Brand Film & Shoot',
      poster: 'assets/reels/sarvarth-reel.webp',
    },
    {
      url: 'https://www.instagram.com/reel/DaNUzlltZk7/',
      client: 'IT Firm Campaign',
      title: 'Leadership & Strategy Reel',
      poster: 'assets/reels/it-firm-reel.webp',
    },
  ],
};

/* ---------- Applies the content above to the page (no need to edit) ---------- */
(function applyEmergContent() {
  const content = window.EMERG_CONTENT;
  if (!content) return;

  const track = document.getElementById('galleryTrack');
  const dotsWrap = document.getElementById('galleryDots');
  if (track && dotsWrap && Array.isArray(content.gallery) && content.gallery.length) {
    const slideTemplate = track.querySelector('.gallery-slide');
    const dotTemplate = dotsWrap.querySelector('.gallery-dot');
    if (slideTemplate && dotTemplate) {
      track.replaceChildren();
      dotsWrap.replaceChildren();
      content.gallery.forEach((item, i) => {
        const slide = slideTemplate.cloneNode(true);
        slide.dataset.index = String(i);
        const img = slide.querySelector('.gallery-img');
        if (img) { img.src = item.src; img.alt = item.alt || ''; img.loading = i < 2 ? 'eager' : 'lazy'; img.decoding = 'async'; }
        const badge = slide.querySelector('.gallery-badge');
        if (badge) badge.textContent = item.badge || '';
        const title = slide.querySelector('.gallery-card-title');
        if (title) title.textContent = item.title || '';
        track.appendChild(slide);

        const dot = dotTemplate.cloneNode(true);
        dot.dataset.slide = String(i);
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dot.classList.toggle('active', i === 0);
        dotsWrap.appendChild(dot);
      });
    }
  }

  const reelsGrid = document.querySelector('#work-reels-showcase .reels-grid');
  if (reelsGrid && Array.isArray(content.reels) && content.reels.length) {
    const reelTemplate = reelsGrid.querySelector('.reel-card');
    if (reelTemplate) {
      reelsGrid.replaceChildren();
      content.reels.forEach((reel) => {
        const item = typeof reel === 'string' ? { url: reel, client: 'EMERG', title: 'Instagram reel' } : reel;
        const card = reelTemplate.cloneNode(true);
        card.setAttribute('data-reel-url', item.url);
        card.setAttribute('data-reel-client', item.client || 'EMERG');
        card.setAttribute('data-reel-title', item.title || 'Instagram Reel');
        card.setAttribute('aria-label', `${item.client}: ${item.title}`);
        const tagline = card.querySelector('.reel-tagline');
        if (tagline) tagline.textContent = item.client;
        const topLink = card.querySelector('.reel-top-link');
        if (topLink) topLink.setAttribute('aria-label', `Open ${item.client} reel on Instagram`);
        const posterBtn = card.querySelector('.reel-poster-btn');
        if (posterBtn) posterBtn.setAttribute('aria-label', `Play ${item.client} reel`);
        const coverImg = card.querySelector('.reel-cover-img');
        if (coverImg) {
          coverImg.src = item.poster || 'assets/studio/high-impact-visual-content.webp';
          coverImg.alt = `${item.client} — ${item.title}`;
        }
        const captionTitle = card.querySelector('.reel-poster-title');
        if (captionTitle) captionTitle.textContent = item.title || item.client;
        reelsGrid.appendChild(card);
      });
      reelsGrid.className = `reels-grid reels-count-${Math.min(content.reels.length, 3)}`;
    }
  }
})();
