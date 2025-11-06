function getAllProducts() {
  const products = localStorage.getItem('products');
  if (!products) {
    const defaultProducts = getProducts();
    localStorage.setItem('products', JSON.stringify(defaultProducts));
    return defaultProducts;
  }
  return JSON.parse(products);
}

function addProduct(product) {
  const products = getAllProducts();
  const newProduct = {
    ...product,
    id: Date.now().toString()
  };
  products.push(newProduct);
  localStorage.setItem('products', JSON.stringify(products));
  return newProduct;
}

function updateProduct(productId, updates) {
  const products = getAllProducts();
  const index = products.findIndex(p => p.id === productId);
  if (index !== -1) {
    products[index] = { ...products[index], ...updates };
    localStorage.setItem('products', JSON.stringify(products));
  }
}

function deleteProduct(productId) {
  const products = getAllProducts();
  const filtered = products.filter(p => p.id !== productId);
  localStorage.setItem('products', JSON.stringify(filtered));
}