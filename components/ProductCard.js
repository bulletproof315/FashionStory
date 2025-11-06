function ProductCard({ product }) {
  try {
    const [added, setAdded] = React.useState(false);

    const addToCart = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const existingItem = cart.find(item => item.id === product.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    };

    const goToDetail = () => {
      window.location.href = `product-detail.html?id=${product.id}`;
    };

    return (
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow" data-name="product-card" data-file="components/ProductCard.js">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-80 object-cover cursor-pointer" 
          onClick={goToDetail}
        />
        <div className="p-4">
          <h3 
            className="font-semibold text-lg mb-2 cursor-pointer hover:text-[var(--primary-color)] transition-colors" 
            onClick={goToDetail}
          >
            {product.name}
          </h3>
          <p className="text-[var(--primary-color)] font-bold text-xl mb-4">₹{product.price}</p>
          <button 
            onClick={addToCart}
            className={`w-full py-2 rounded-full font-medium transition ${
              added ? 'bg-green-500 text-white' : 'bg-[var(--primary-color)] text-white hover:opacity-90'
            }`}
          >
            {added ? 'Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProductCard component error:', error);
    return null;
  }
}