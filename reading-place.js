'use strict';

const readingPlace = (() => {
  const markers = {
    reader: '#passages .passage',
    questions: '#question-detail > .question-header, #question-detail > .question-scenario, #question-detail > .question-reading-list, #question-detail > .discovery-connections',
    excerpt: '.archive-original > p',
    'path-context': '.path-context-original p, .path-context-text > p',
    'path-reader': '.path-lesson > p, .path-lesson > section',
    curriculum: '.curriculum-lesson .curriculum-panel, .curriculum-lesson .concept-branches',
    tree: '.tree-detail > section, .tree-detail .concept-branches'
  };
  const prefix = 'grove-reading-place-v1:';
  const positions = new Map();
  let active;
  let timer;

  function remember() {
    if (!active || active.view.hidden) return;
    const { hash, view } = active;
    const line = Math.min(120, innerHeight / 4);
    const items = [...view.querySelectorAll(markers[view.id])];
    const index = items.findIndex(item => {
      const rect = item.getBoundingClientRect();
      return rect.top <= line && rect.bottom > line;
    });
    const position = { y: scrollY, index, offset: items[index]?.getBoundingClientRect().top };
    positions.set(hash, position);
    try { localStorage.setItem(prefix + hash, JSON.stringify(position)); } catch { /* Keep the position for this visit. */ }
  }

  function leave() {
    clearTimeout(timer);
    remember();
    active = null;
  }

  function open(hash, view) {
    if (!markers[view?.id] || (view.id === 'questions' && !hash.startsWith('questions/ask/'))
      || (view.id === 'curriculum' && !hash.startsWith('curriculum/lesson/'))
      || (view.id === 'tree' && !/^tree\/(?:term|study)\//.test(hash))) return;
    active = { hash, view };
    let position = positions.get(hash);
    if (!position) {
      try { position = JSON.parse(localStorage.getItem(prefix + hash) || localStorage.getItem(prefix + hash.split('?')[0])); } catch { /* Start at the top. */ }
    }
    if (!Number.isFinite(position?.y) || position.y <= 0) return;
    const target = view.querySelectorAll(markers[view.id])[position.index];
    if (target && Number.isFinite(position.offset)) {
      const top = scrollY + target.getBoundingClientRect().top - position.offset;
      window.scrollTo({ top, behavior: 'instant' });
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    } else {
      window.scrollTo({ top: position.y, behavior: 'instant' });
    }
  }

  function init() {
    history.scrollRestoration = 'manual';
    window.addEventListener('scroll', () => {
      if (!active) return;
      clearTimeout(timer);
      timer = setTimeout(remember, 180);
    }, { passive: true });
    window.addEventListener('pagehide', remember);
  }

  function fromText(options) {
    const source = options.get('text');
    if (!source || source.length > 4096 || !/^(?:read\/[a-z-]+|excerpt\/\d+\/\d+)(?:\?[^#]*)?$/.test(source)) return null;
    const query = new URLSearchParams({ text: source }).toString();
    return { href: '#' + source, label: 'Back to this passage', nav: 'library', query: '?' + query, text: source };
  }

  function lessonHref(href, source = location.hash) {
    return href + '?' + new URLSearchParams({ text: source.slice(1) });
  }

  function fromPath(options) {
    const source = options.get('pathFrom');
    const match = source?.length <= 2048 && /^path\/([a-z-]+)\/([1-9]\d*)(?:\?[^#]*)?$/.exec(source);
    const path = match && readingPaths.find(item => item.id === match[1] && item.steps[Number(match[2]) - 1]);
    if (!path) return null;
    return {
      href: '#' + source, label: 'Back to ' + path.title, nav: 'paths',
      query: '?' + new URLSearchParams({ pathFrom: source }), path: source
    };
  }

  function withPathOrigin(href, source) {
    return href + (href.includes('?') ? '&' : '?') + new URLSearchParams({ pathFrom: source });
  }

  return { init, open, leave, fromText, lessonHref, fromPath, withPathOrigin };
})();
