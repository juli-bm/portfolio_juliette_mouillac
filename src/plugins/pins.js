// Apply a subtle random rotation between -3deg and 3deg to elements marked as pins
function applyPinRotations(root = document) {
  const pins = root.querySelectorAll('.pin, [data-pin]');
  pins.forEach(el => {
    // generate a random number in [-3, 3]
    const deg = (Math.random() * 6) - 3;

    // For SVG elements, use CSS transforms with transform-box so rotation behaves as expected
    const isSVG = typeof SVGElement !== 'undefined' && el instanceof SVGElement;

    if (isSVG) {
      // prefer using CSS transforms for consistency; ensure transform-box is set
      el.style.transformBox = el.style.transformBox || 'fill-box';
      el.style.transformOrigin = el.style.transformOrigin || 'center center';
      // append to existing inline style.transform if present
      const existing = el.style.transform && el.style.transform !== '' ? el.style.transform : '';
      el.style.transform = `${existing} rotate(${deg}deg)`;
    } else {
      // HTML element
      el.style.display = el.style.display || 'inline-block';
      el.style.transformOrigin = el.style.transformOrigin || 'center center';

      // preserve existing computed transform if present by appending the rotate
      const existingComputed = getComputedStyle(el).transform;
      if (existingComputed && existingComputed !== 'none') {
        // If there's an inline transform already, prefer that to avoid reading computed matrix
        const existingInline = el.style.transform && el.style.transform !== '' ? el.style.transform : existingComputed;
        el.style.transform = `${existingInline} rotate(${deg}deg)`;
      } else {
        el.style.transform = `rotate(${deg}deg)`;
      }
    }
  });
}

// Expose globally so dynamic content can re-run
if (typeof window !== 'undefined') {
  window.applyPinRotations = applyPinRotations;
  // Keep a DOMContentLoaded fallback for non-framework pages
  document.addEventListener('DOMContentLoaded', () => applyPinRotations());
}

export { applyPinRotations };
