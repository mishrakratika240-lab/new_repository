/* ==========================================================================
   मेरी सहेली (Meri Saheli) — Interactive Magazine Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Reading Progress Bar & Sticky Header Shadow
  const progressBar = document.getElementById('readingProgress');
  const siteHeader = document.getElementById('siteHeader');

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${progress}%`;
    if (siteHeader) siteHeader.classList.toggle('scrolled', scrollTop > 24);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Scroll-Reveal Animations (IntersectionObserver)
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-scale');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  const toggleDrawer = (open) => {
    mobileDrawer?.classList.toggle('open', open);
    drawerBackdrop?.classList.toggle('open', open);
    mobileDrawer?.setAttribute('aria-hidden', String(!open));
    mobileMenuBtn?.setAttribute('aria-expanded', String(open));
  };

  mobileMenuBtn?.addEventListener('click', () => toggleDrawer(true));
  closeDrawerBtn?.addEventListener('click', () => toggleDrawer(false));
  drawerBackdrop?.addEventListener('click', () => toggleDrawer(false));
  document.querySelectorAll('.mobile-nav-list a').forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  // 4. Category Filter Pills
  const catPills = document.querySelectorAll('.cat-pill');
  const editorialCards = document.querySelectorAll('#featuredFilterGrid .editorial-card');

  catPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      catPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;

      editorialCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-card', !match);
      });
    });
  });

  // 5. Interactive Podcast Player
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playPauseIcon = document.getElementById('playPauseIcon');
  const waveform = document.getElementById('podcastWaveform');
  const progressFill = document.getElementById('podcastProgressFill');
  const currentTimeLabel = document.getElementById('currentTimeLabel');
  const totalTimeLabel = document.getElementById('totalTimeLabel');
  const playerTitle = document.getElementById('playerTitle');
  const playerHost = document.getElementById('playerHost');
  const episodeBtns = document.querySelectorAll('.episode-btn');

  let isPlaying = false;
  let simSeconds = 72;
  let playTimer = null;

  const formatTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const setPlayingState = (playing) => {
    isPlaying = playing;
    if (playPauseIcon) playPauseIcon.textContent = playing ? '❚❚' : '▶';
    waveform?.classList.toggle('playing', playing);

    if (playTimer) clearInterval(playTimer);
    if (playing) {
      playTimer = setInterval(() => {
        simSeconds += 1;
        if (currentTimeLabel) currentTimeLabel.textContent = formatTime(simSeconds);
        const pct = Math.min(100, 15 + (simSeconds % 300) / 3.5);
        if (progressFill) progressFill.style.width = `${pct}%`;
      }, 1000);
    }
  };

  playPauseBtn?.addEventListener('click', () => setPlayingState(!isPlaying));

  episodeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      episodeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (playerTitle) playerTitle.textContent = btn.dataset.title || '';
      if (playerHost) playerHost.textContent = btn.dataset.host || '';
      if (totalTimeLabel) totalTimeLabel.textContent = btn.dataset.duration || '20:00';
      simSeconds = 0;
      if (currentTimeLabel) currentTimeLabel.textContent = '00:00';
      if (progressFill) progressFill.style.width = '4%';
      setPlayingState(true);
    });
  });

  // 6. Quick-Read Article Modal
  const articleData = {
    cover: {
      category: 'Cover Story',
      title: 'Grace in Every Thread: The New Voice of Modern Indian Women',
      meta: 'By Meera Deshmukh • December 2026 Edition',
      paragraphs: [
        'Across studios in Jaipur, boardrooms in Bengaluru, and quiet home ateliers in Varanasi, a new cultural confidence is taking root. Modern Indian women are no longer choosing between tradition and ambition—they are weaving both together on their own terms.',
        'In our Winter Festive Cover Story, we sit down with weavers, filmmakers, founders, and mothers who are redefining what success feels like: slower mornings, intentional craft, and unapologetic self-expression.'
      ]
    },
    cinema: {
      category: 'Entertainment',
      title: 'Women Directors Sweeping 2026 Festival Cinema',
      meta: 'By Aarohi Nair • 5 min read',
      paragraphs: [
        'This year’s most talked-about Indian films share a common thread: deeply personal, nuanced female perspectives behind the camera.',
        'From intimate Malayalam dramas to sharp Hindi satires, audiences are rewarding honesty over spectacle—making 2026 a landmark year for women storytellers.'
      ]
    },
    yoga: {
      category: 'Health & Fitness',
      title: 'Sunlight, Breath & Strength: A 15-Minute Morning Reset',
      meta: 'By Dr. Nandini Rao • 4 min read',
      paragraphs: [
        'Starting your morning with 5 minutes of gentle Surya Namaskar variations followed by Nadi Shodhana pranayama helps regulate cortisol and steady energy levels through the afternoon.',
        'Pair your flow with warm jeera-ajwain water and a protein-rich breakfast for sustainable hormonal balance.'
      ]
    },
    recipe: {
      category: 'Recipes',
      title: 'Saffron Rose Phirni & Cardamom Masala Chai',
      meta: 'By Srijan Kitchen • 25 min prep',
      paragraphs: [
        'Soak 3 tbsp basmati rice for 20 minutes, pulse coarsely, and simmer gently in 500ml full-cream milk with crushed green cardamom and a pinch of Kashmiri kesar.',
        'Sweeten lightly with jaggery powder or date syrup, chill in earthen matkas, and garnish with dried rose petals and slivered pistachios.'
      ]
    },
    beauty: {
      category: 'Beauty',
      title: 'Winter Radiance: Rosewater, Ceramides & Gold Glow',
      meta: 'By Tanya Bedi • 6 min read',
      paragraphs: [
        'Cold air strips the skin’s lipid barrier faster than you realize. Swap foaming cleansers for a creamy oat wash, mist with pure Kannauj rosewater, and seal with a ceramide-rich moisturizer.',
        'Finish with a drop of kumkumadi oil at night for natural morning luminosity.'
      ]
    },
    relationship: {
      category: 'Relationship & Romance',
      title: 'The Art of Setting Loving Boundaries With Family',
      meta: 'By Ask Srijan Column • 5 min read',
      paragraphs: [
        'Boundaries are not walls—they are bridges that allow relationships to stay warm without resentment.',
        'Try phrasing needs around connection: "I love spending Sundays with everyone, and I also need an hour to recharge so I can be fully present with you."'
      ]
    },
    story: {
      category: 'Short Stories',
      title: 'Monsoon Letters on Platform Four',
      meta: 'By Kavita Sharma • 9 min read',
      paragraphs: [
        'The 6:15 local always smelled of wet wool and roasted peanuts. Every July, Ritu would stand by the iron pillar near the bookstall and slip a stamped postcard inside the second shelf of Urdu poetry.',
        'Ten monsoons passed before the bookseller handed her an envelope addressed simply to "The Girl Who Loves Rain."'
      ]
    },
    ebooks: {
      category: 'Magazine & E-Books',
      title: 'सृजन Digital Library & Collector’s Issues',
      meta: 'Print + Instant E-Book Access',
      paragraphs: [
        'Unlock our complete archive of festive cookbooks, Hindi-English short story anthologies, and annual wellness planners—formatted beautifully for phone, tablet, and e-readers.',
        'Subscribe below to receive the December 2026 Collector’s Issue straight to your inbox.'
      ]
    }
  };

  const articleModal = document.getElementById('articleModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalBody = document.getElementById('modalBody');

  document.querySelectorAll('.open-article-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.article || 'cover';
      const data = articleData[key] || articleData.cover;
      if (modalCategory) modalCategory.textContent = data.category;
      if (modalTitle) modalTitle.textContent = data.title;
      if (modalMeta) modalMeta.textContent = data.meta;
      if (modalBody) {
        modalBody.innerHTML = data.paragraphs.map((p) => `<p>${p}</p>`).join('');
      }
      articleModal?.classList.add('open');
      articleModal?.setAttribute('aria-hidden', 'false');
    });
  });

  const closeArticleModal = () => {
    articleModal?.classList.remove('open');
    articleModal?.setAttribute('aria-hidden', 'true');
  };

  closeModalBtn?.addEventListener('click', closeArticleModal);
  articleModal?.addEventListener('click', (e) => {
    if (e.target === articleModal) closeArticleModal();
  });

  // 7. Search Modal
  const searchModal = document.getElementById('searchModal');
  const openSearchBtn = document.getElementById('openSearchBtn');
  const closeSearchBtn = document.getElementById('closeSearchBtn');
  const searchInput = document.getElementById('searchInput');

  openSearchBtn?.addEventListener('click', () => {
    searchModal?.classList.add('open');
    searchModal?.setAttribute('aria-hidden', 'false');
    setTimeout(() => searchInput?.focus(), 120);
  });

  const closeSearch = () => {
    searchModal?.classList.remove('open');
    searchModal?.setAttribute('aria-hidden', 'true');
  };

  closeSearchBtn?.addEventListener('click', closeSearch);
  searchModal?.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearch();
  });

  document.querySelectorAll('.search-tag').forEach((tag) => {
    tag.addEventListener('click', () => {
      const target = tag.dataset.jump;
      closeSearch();
      if (target) {
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 8. Newsletter Subscription Feedback
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletterEmail');
  const newsletterFeedback = document.getElementById('newsletterFeedback');

  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterEmail?.value.trim();
    if (!email) return;
    if (newsletterFeedback) {
      newsletterFeedback.textContent = `Welcome to the सृजन Circle! Your first issue is on its way to ${email}.`;
    }
    newsletterForm.reset();
  });

  // 9. Animated Stat Counters (Dean's Desk)
  const statNums = document.querySelectorAll('.stat-num');
  if (statNums.length && 'IntersectionObserver' in window) {
    const statObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.target || 0);
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 35));
          const timer = setInterval(() => {
            current = Math.min(target, current + step);
            el.textContent = String(current);
            if (current >= target) clearInterval(timer);
          }, 28);
          statObserver.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    statNums.forEach((el) => statObserver.observe(el));
  }

  // 10. Interactive Reader's Poll
  const pollOptions = document.querySelectorAll('.poll-option');
  const pollNote = document.getElementById('pollNote');
  let hasVoted = false;

  pollOptions.forEach((opt) => {
    opt.addEventListener('click', () => {
      if (hasVoted) return;
      hasVoted = true;
      const currentVotes = Number(opt.dataset.votes || 0) + 1;
      opt.dataset.votes = String(currentVotes);
      opt.classList.add('voted');

      let total = 0;
      pollOptions.forEach((o) => {
        total += Number(o.dataset.votes || 0);
      });

      pollOptions.forEach((o) => {
        const v = Number(o.dataset.votes || 0);
        const pct = total > 0 ? Math.round((v / total) * 100) : 0;
        const pctLabel = o.querySelector('.poll-pct');
        const bar = o.querySelector('.poll-bar span');
        if (pctLabel) pctLabel.textContent = `${pct}%`;
        if (bar) bar.style.width = `${pct}%`;
      });

      if (pollNote) {
        pollNote.textContent = `Thank you for voting! (${total} total votes recorded)`;
      }
    });
  });

  // 11. Contributor Pitch Form
  const contributeForm = document.getElementById('contributeForm');
  const contribFeedback = document.getElementById('contribFeedback');

  contributeForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('contribTitle')?.value.trim();
    const name = document.getElementById('contribName')?.value.trim();
    if (!title || !name) return;
    if (contribFeedback) {
      contribFeedback.textContent = `Thank you, ${name}! Your pitch "${title}" has been queued for the सृजन Editorial Board.`;
    }
    contributeForm.reset();
  });
});
