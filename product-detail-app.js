function ProductDetailApp() {
  try {
    const [user, setUser] = React.useState(null);
    const [product, setProduct] = React.useState(null);
    const [selectedImage, setSelectedImage] = React.useState(0);

    React.useEffect(() => {
      const currentUser = getCurrentUser();
      setUser(currentUser);
      
      const params = new URLSearchParams(window.location.search);
      const productId = params.get('id');
      
      if (productId) {
        const products = getAllProducts();
        const found = products.find(p => p.id === productId);
        setProduct(found);
      }
    }, []);

    const addToCart = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const existingItem = cart.find(item => item.id === product.id);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({ ...product, quantity: 1 });
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      window.location.href = 'cart.html';
    };

    if (!product) {
      return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    const images = product.images || [product.image];

    return (
      <div className="min-h-screen bg-white">
        <Navbar user={user} />
        <AdminFloatingButton />
        
        <div className="pt-24 pb-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <img src={images[selectedImage]} alt={product.name} className="w-full h-96 object-cover rounded-lg mb-4" />
                <div className="grid grid-cols-4 gap-2">
                  {images.map((img, idx) => (
                    <img 
                      key={idx}
                      src={img} 
                      alt={`${product.name} ${idx + 1}`}
                      onClick={() => setSelectedImage(idx)}
                      className={`w-full h-24 object-cover rounded cursor-pointer ${selectedImage === idx ? 'ring-2 ring-[var(--primary-color)]' : ''}`}
                    />
                  ))}
                </div>
              </div>
              
              <div>
                <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
                <p className="text-3xl text-[var(--primary-color)] font-bold mb-6">₹{product.price}</p>
                <p className="text-[var(--text-light)] mb-8">{product.description || 'Premium quality product from our collection'}</p>
                <button onClick={addToCart} className="w-full bg-[var(--primary-color)] text-white py-4 rounded-full font-medium hover:opacity-90 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('ProductDetailApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ProductDetailApp />);