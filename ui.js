const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB'
});

export function renderCategories(select, products) {
  const categories = [...new Set(products.map(product => product.category))];
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    select.append(option);
  });
}

export function renderProducts(container, products, empty, count) {
  container.replaceChildren();
  empty.hidden = products.length > 0;
  count.textContent = `Найдено товаров: ${products.length}`;
  products.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product';
    const name = document.createElement('h2');
    name.textContent = product.name;
    const category = document.createElement('p');
    category.className = 'category';
    category.textContent = product.category;
    const price = document.createElement('p');
    price.className = 'price';
    price.textContent = currency.format(product.price);
    card.append(name, category, price);
    container.append(card);
  });
}
