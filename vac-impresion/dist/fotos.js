// La vista ampliada usa las mismas fotos que el catálogo, sin recortarlas.
(() => {
  const viewer = document.querySelector('#photo-dialog');
  const expanded = document.querySelector('#photo-expanded');
  let product;

  for (const button of document.querySelectorAll('.photo')) {
    const image = button.querySelector('img');
    const handleError = () => { button.hidden = true; };
    image.addEventListener('error', handleError);
    if (image.complete && !image.naturalWidth) handleError();

    button.addEventListener('click', () => {
      const card = button.closest('article');
      product = card.dataset.product;
      expanded.src = image.src;
      expanded.alt = image.alt;
      viewer.querySelector('h3').textContent = card.querySelector('h3').textContent;
      viewer.showModal();
    });
  }

  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.querySelector('.btn').addEventListener('click', () => {
    viewer.close();
    window.cotizarProducto(product);
  });
})();
