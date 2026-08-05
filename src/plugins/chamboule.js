// Chamboule plugin: supports both a directive (splitting text) and a direct initializer
// that targets existing letter elements with class `patch-title__letter`.

function splitToLetters(el) {
  const text = el.textContent || '';
  // Clear element and recreate spans, preserving spaces
  el.innerHTML = '';
  const frag = document.createDocumentFragment();
  for (const ch of text) {
    const span = document.createElement('span');
    span.className = 'ch-letter';
    // Use non-breaking space to preserve gaps
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    frag.appendChild(span);
  }
  el.appendChild(frag);
}

function computeRects(letters) {
  return Array.from(letters).map(l => l.getBoundingClientRect());
}

function applyDisplacementTo(letters, sourceIndex, options = {}) {
  const base = options.base || 60; // maximum displacement in px
  const decay = options.decay || 0.6; // how fast displacement decays with distance

  const rects = computeRects(letters);
  const srcRect = rects[sourceIndex];
  const srcX = srcRect.left + srcRect.width / 2;
  const srcY = srcRect.top + srcRect.height / 2;

  letters.forEach((el, i) => {
    const r = rects[i];
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = cx - srcX;
    const dy = cy - srcY;
    const dist = Math.sqrt(dx * dx + dy * dy) || 1;
    // displacement magnitude decreases with distance
    const strength = base / Math.pow(dist, decay);
    const nx = (dx / dist) * strength;
    const ny = (dy / dist) * strength;
    // add slight random rotation to make it chaotic
    const rot = (Math.random() - 0.5) * 25; // -12.5 to 12.5 deg
    el.style.transform = `translate3d(${nx.toFixed(2)}px, ${ny.toFixed(2)}px, 0) rotate(${rot}deg)`;
    el.style.zIndex = 1000 + (letters.length - i);
    el.style.transition = el.style.transition || 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.willChange = 'transform';
  });
}

function resetLetters(letters) {
  letters.forEach(el => {
    el.style.transform = '';
    el.style.zIndex = '';
    // leave transition so it animates back
  });
}

// Initialize chamboule behavior for existing letters with selector (default '.patch-title__letter')
function initPatchTitleChamboule(selector = '.patch-title__letter', options = {}) {
  const letters = Array.from(document.querySelectorAll(selector));
  if (!letters.length) return;

  // Group letters by their closest common parent to avoid mixing different titles
  const groups = new Map();
  letters.forEach(letter => {
    const parent = letter.closest('[data-patch-title]') || letter.parentElement || document.body;
    if (!groups.has(parent)) groups.set(parent, []);
    groups.get(parent).push(letter);
  });

  const handlers = [];

  groups.forEach((groupLetters, parent) => {
    // ensure inline-block so transforms don't collapse layout
    groupLetters.forEach(l => l.style.display = l.style.display || 'inline-block');

    const onEnter = e => {
      const target = e.target.closest(selector);
      if (!target || !parent.contains(target)) return;
      const index = groupLetters.indexOf(target);
      if (index === -1) return;
      applyDisplacementTo(groupLetters, index, options);
    };
    const onLeave = e => {
      // If leaving the parent container, reset; otherwise ignore
      const related = e.relatedTarget;
      if (related && parent.contains(related)) return;
      resetLetters(groupLetters);
    };

    parent.addEventListener('pointerenter', onEnter, true);
    parent.addEventListener('pointerleave', onLeave, true);
    // also support click to trigger on touch
    parent.addEventListener('click', onEnter, true);

    handlers.push({ parent, onEnter, onLeave });
  });

  // return a cleanup function
  return function destroy() {
    handlers.forEach(h => {
      h.parent.removeEventListener('pointerenter', h.onEnter, true);
      h.parent.removeEventListener('pointerleave', h.onLeave, true);
      h.parent.removeEventListener('click', h.onEnter, true);
    });
  };
}

function installDirective(appOrVue) {
  // For Vue 3, appOrVue is the app instance and directive signature is mounted/unmounted
  const isVue3 = !!(appOrVue && appOrVue.directive);

  const directive = {
    mounted(el, binding) {
      // split text into letters if the element hasn't already been split
      if (!el.querySelectorAll || el.querySelectorAll('.ch-letter').length === 0) {
        splitToLetters(el);
      }
      const letters = el.querySelectorAll('.ch-letter');
      if (!letters || letters.length === 0) return;

      // event handlers
      const onEnter = e => {
        const target = e.target.closest('.ch-letter');
        if (!target) return;
        const index = Array.prototype.indexOf.call(letters, target);
        applyDisplacementTo(letters, index, binding.value || {});
      };
      const onLeave = () => resetLetters(letters);

      el.__chHandlers = { onEnter, onLeave };

      // pointerenter to trigger when hovering each letter
      el.addEventListener('pointerenter', onEnter, true);
      el.addEventListener('pointerleave', onLeave, true);
      // also support click for touch users
      el.addEventListener('click', onEnter, true);
      document.addEventListener('click', onLeave);
    },
    unmounted(el) {
      if (!el.__chHandlers) return;
      el.removeEventListener('pointerenter', el.__chHandlers.onEnter, true);
      el.removeEventListener('pointerleave', el.__chHandlers.onLeave, true);
      el.removeEventListener('click', el.__chHandlers.onEnter, true);
      document.removeEventListener('click', el.__chHandlers.onLeave);
      delete el.__chHandlers;
    }
  };

  if (isVue3) {
    appOrVue.directive('chamboule', directive);
  } else if (typeof window !== 'undefined' && window.Vue) {
    // Vue 2 global registration
    window.Vue.directive('chamboule', directive);
  }
}

export default {
  install(app) {
    installDirective(app);
  }
};

// exports
export { splitToLetters, applyDisplacementTo as applyDisplacement, resetLetters, initPatchTitleChamboule };
