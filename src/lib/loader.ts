export function initAppLoader() {
  if (typeof window === 'undefined') return;

  const loader = document.getElementById('app-loader');
  if (!loader) return;

  const progressBar = document.getElementById('loader-progress');

  // If already visited, hide immediately
  if (sessionStorage.getItem('hillside_visited')) {
    loader.classList.add('loaded');
    setTimeout(() => {
      if (loader.parentNode) loader.parentNode.removeChild(loader);
    }, 50);
    return;
  }

  // Update progress
  if (progressBar) progressBar.style.width = '60%';

  const dismiss = () => {
    if (progressBar) progressBar.style.width = '100%';
    sessionStorage.setItem('hillside_visited', 'true');
    loader.classList.add('loaded');
    setTimeout(() => {
      if (loader.parentNode) {
        loader.parentNode.removeChild(loader);
      }
    }, 380);
  };

  // Wait for fonts or timeout
  const fontPromise = document.fonts ? document.fonts.ready : Promise.resolve();
  const maxTimeout = new Promise((resolve) => setTimeout(resolve, 2200));

  Promise.race([fontPromise, maxTimeout]).then(() => {
    // Quick microtask before dismiss so paint completes
    requestAnimationFrame(() => {
      dismiss();
    });
  });
}
