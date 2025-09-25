initButtonHidden();

function initButtonHidden() {
  const button = document.getElementById('see-all-products-button');
  const articlesList = document.getElementById('articles-list');

  button.addEventListener('click', () => {
    articlesList.classList.remove('only-display-3-articles');
  });
}