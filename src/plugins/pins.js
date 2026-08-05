// Apply a subtle random rotation between -3deg and 3deg to elements marked as pins
function applyPinRotations(root = document) {
  const pins = root.querySelectorAll('.pin, [data-pin]');
  pins.forEach(el => {
    // generate a random number in [-3, 3)
    const deg = (Math.random() * 6) - 3;
    // preserve existing transform if present by appending the rotate
    const existing = getComputedStyle(el).transform;
    // prefer using style.transform to directly set rotation; keep transform-origin centered
    el.style.transformOrigin = el.style.transformOrigin || 'center center';
    // If there's an existing transform that's not 'none', append rotate to it
    if (existing && existing !== 'none') {
      el.style.transform = `${existing} rotate(${deg}deg)`;
    } else {
      el.style.transform = `rotate(${deg}deg)`;
    }
  });
}

// Run on DOMContentLoaded
if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => applyPinRotations());
  // expose so dynamic content can re-run
  window.applyPinRotations = applyPinRotations;
}

export { applyPinRotations };
