import { products } from './data.js';
import { renderCategories, renderProducts } from './ui.js';

const search = document.querySelector('#search');
const category = document.querySelector('#category');
const sort = document.querySelector('#sort');
const reset = document.querySelector('#reset');
const catalog = document.querySelector('#catalog');
const empty = document.querySelector('#empty');
const count = document.querySelector('#count');

function updateCatalog() {
  const query = search.value.trim().toLowerCase();
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(query) &&
    (category.value === 'all' || product.category === category.value)
  );
  filtered.sort((a, b) => sort.value === 'asc' ? a.price - b.price : b.price - a.price);
  renderProducts(catalog, filtered, empty, count);
}

search.addEventListener('input', updateCatalog);
category.addEventListener('change', updateCatalog);
sort.addEventListener('change', updateCatalog);
reset.addEventListener('click', () => {
  search.value = '';
  category.value = 'all';
  sort.value = 'asc';
  updateCatalog();
  search.focus();
});

renderCategories(category, products);
updateCatalog();
