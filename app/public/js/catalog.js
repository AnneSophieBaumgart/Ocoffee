initButtonHidden();

function initButtonHidden() {
  const button = document.getElementById('see-all-products-button');
  const articlesList = document.getElementById('articles-list');

  button.addEventListener('click', () => {
    if (articlesList.classList.contains('only-display-3-articles')) {
      articlesList.classList.remove('only-display-3-articles');
    } else {
      articlesList.classList.add('only-display-3-articles');
    }
  });
};
