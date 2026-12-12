import { BROADCAST_EPISODES } from '../data/episodes';

function createYouTubeIframe(youtubeId: string, title: string): HTMLIFrameElement {
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0`;
  iframe.title = title;
  iframe.allow =
    'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;
  iframe.className = 'h-full w-full border-0';
  return iframe;
}

function initTheater(): void {
  const stage = document.querySelector<HTMLElement>('[data-theater-stage]');
  if (!stage) return;

  const dateEl = document.querySelector<HTMLElement>('[data-theater-date]');
  const headlineEl = document.querySelector<HTMLElement>('[data-theater-headline]');
  const guestEl = document.querySelector<HTMLElement>('[data-theater-guest]');
  const summaryEl = document.querySelector<HTMLElement>('[data-theater-summary]');
  const tagsEl = document.querySelector<HTMLElement>('[data-theater-tags]');
  const ytLinkEl = document.querySelector<HTMLAnchorElement>('[data-theater-yt-link]');

  const mountPlayer = (youtubeId: string, headline: string): void => {
    stage.dataset.activeId = youtubeId;
    stage.dataset.activeTitle = headline;
    stage.replaceChildren(createYouTubeIframe(youtubeId, headline));
  };

  // Initial click-to-play facade button
  const playBtn = stage.querySelector<HTMLButtonElement>('[data-theater-play-btn]');
  playBtn?.addEventListener('click', () => {
    const id = stage.dataset.activeId;
    const title = stage.dataset.activeTitle ?? 'All Bizzness Sports Broadcast';
    if (id) mountPlayer(id, title);
  });

  const loadEpisodeById = (youtubeId: string, scrollToPlayer = true): void => {
    const ep = BROADCAST_EPISODES.find((item) => item.youtubeId === youtubeId);
    if (!ep) return;

    mountPlayer(ep.youtubeId, ep.headline);

    if (dateEl) {
      dateEl.textContent = `${ep.date} · ${ep.runtime}`;
      dateEl.setAttribute('datetime', ep.date);
    }
    if (headlineEl) headlineEl.textContent = ep.headline;
    if (guestEl) {
      if (ep.guest) {
        guestEl.textContent = `Guest: ${ep.guest}`;
        guestEl.classList.remove('hidden');
      } else {
        guestEl.textContent = '';
        guestEl.classList.add('hidden');
      }
    }
    if (summaryEl) summaryEl.textContent = ep.summary;
    if (tagsEl) {
      tagsEl.replaceChildren(
        ...ep.tags.map((tag) => {
          const span = document.createElement('span');
          span.className =
            'rounded-md border border-line bg-obsidian/80 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300';
          span.textContent = tag;
          return span;
        })
      );
    }
    if (ytLinkEl) {
      ytLinkEl.href = `https://www.youtube.com/watch?v=${ep.youtubeId}`;
    }

    // Highlight active archive card
    document.querySelectorAll<HTMLElement>('[data-episode-card]').forEach((card) => {
      const btn = card.querySelector<HTMLElement>('[data-load-episode]');
      const isMatch = btn?.dataset.youtubeId === ep.youtubeId;
      card.classList.toggle('border-crimson', isMatch);
      card.classList.toggle('ring-1', isMatch);
      card.classList.toggle('ring-crimson/40', isMatch);
    });

    if (scrollToPlayer) {
      document.getElementById('theater')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Archive cards -> HeroTheater one-click switching
  document.querySelectorAll<HTMLButtonElement>('[data-load-episode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.youtubeId;
      if (id) loadEpisodeById(id, true);
    });
  });

  // Segment jump buttons -> HeroTheater
  document.querySelectorAll<HTMLButtonElement>('[data-jump-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.jumpVideo;
      if (id) loadEpisodeById(id, true);
    });
  });
}

function initScoreboardTabs(): void {
  const tablist = document.querySelector<HTMLElement>('[data-score-tablist]');
  const rail = document.querySelector<HTMLElement>('[data-score-rail]');
  if (!tablist || !rail) return;

  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));

  const selectTab = (selected: HTMLButtonElement): void => {
    const filter = selected.dataset.scoreFilter ?? 'ALL';
    tabs.forEach((tab) => {
      const isSelected = tab === selected;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.toggleAttribute('focusgroupstart', isSelected);
      tab.classList.toggle('text-white', isSelected);
      tab.classList.toggle('text-slate-400', !isSelected);
    });

    rail.querySelectorAll<HTMLElement>('[data-score-card]').forEach((card) => {
      const league = card.dataset.league ?? '';
      let matches = false;
      if (filter === 'ALL') {
        matches = true;
      } else if (filter === 'MADOC_TWEED') {
        matches = league === 'CHMHA' || league === 'TWEED';
      } else if (filter === 'QUINTE_MINOR') {
        matches = league === 'STIRLING' || league === 'CAMPBELL' || league === 'BLVL';
      } else {
        matches = card.dataset.category === filter;
      }
      card.hidden = !matches;
      card.classList.toggle('hidden', !matches);
    });

    selected.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      const idx = tabs.indexOf(tab);
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        const next = tabs[(idx + 1) % tabs.length];
        next.focus();
        selectTab(next);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
        prev.focus();
        selectTab(prev);
      }
    });
  });
}

function initArchiveSearch(): void {
  const input = document.querySelector<HTMLInputElement>('[data-archive-search]');
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-episode-card]'));
  const emptyMsg = document.querySelector<HTMLElement>('[data-archive-empty]');
  if (!input || cards.length === 0) return;

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    let visible = 0;

    for (const card of cards) {
      const haystack = card.dataset.searchText ?? '';
      const show = !query || haystack.includes(query);
      card.hidden = !show;
      card.classList.toggle('hidden', !show);
      if (show) visible += 1;
    }

    emptyMsg?.classList.toggle('hidden', visible > 0);
  });
}

function initAreaFilter(): void {
  const tablist = document.querySelector<HTMLElement>('[data-area-tablist]');
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-friend-card]'));
  if (!tablist || cards.length === 0) return;

  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));

  const selectArea = (selected: HTMLButtonElement): void => {
    const area = selected.dataset.areaFilter ?? 'All';
    tabs.forEach((tab) => {
      const isSelected = tab === selected;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.toggleAttribute('focusgroupstart', isSelected);
      tab.classList.toggle('text-white', isSelected);
      tab.classList.toggle('text-slate-400', !isSelected);
    });

    cards.forEach((card) => {
      const shouldHide = area !== 'All' && card.dataset.area !== area;
      card.hidden = shouldHide;
      card.classList.toggle('hidden', shouldHide);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => selectArea(tab));
    tab.addEventListener('keydown', (event) => {
      const idx = tabs.indexOf(tab);
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        const next = tabs[(idx + 1) % tabs.length];
        next.focus();
        selectArea(next);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
        prev.focus();
        selectArea(prev);
      }
    });
  });
}

function initThemeSwitcher(): void {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-btn]'));
  if (buttons.length === 0) return;

  const applyTheme = (theme: string): void => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('abs-theme', theme);
    } catch {
      // Ignore storage restrictions
    }
    buttons.forEach((btn) => {
      const active = btn.dataset.themeBtn === theme;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('bg-crimson/25', active);
      btn.classList.toggle('border-crimson/50', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('border-transparent', !active);
      btn.classList.toggle('text-slate-400', !active);
    });
  };

  try {
    const saved = localStorage.getItem('abs-theme');
    if (saved && ['crimson', 'scarlet', 'ruby-slate'].includes(saved)) {
      applyTheme(saved);
    }
  } catch {
    // Default crimson
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.themeBtn;
      if (next) applyTheme(next);
    });
  });
}

initTheater();
initScoreboardTabs();
initArchiveSearch();
initAreaFilter();
initThemeSwitcher();
