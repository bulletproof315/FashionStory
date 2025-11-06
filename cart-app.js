function CartApp() {
  try {
    const [user, setUser] = React.useState(null);
    const [sidebarOpen, setSidebarOpen] = React.useState(false);
    const [cart, setCart] = React.useState([]);

    React.useEffect(() => {
      const currentUser = getCurrentUser();
      setUser(currentUser);
      const cartData = JSON.parse(localStorage.getItem('cart') || '[]');
      setCart(cartData);
    }, []);

    const updateQuantity = (id, change) => {
      const updatedCart = cart.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + change);
          return { ...item, quantity: newQty };
        }
        return item;
      });
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    };

    const removeItem = (id) => {
      const updatedCart = cart.filter(item => item.id !== id);
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    };

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
      <div className="min-h-screen bg-white" data-name="cart" data-file="cart-app.js">
        <Navbar user={user} onSidebarToggle={() => setSidebarOpen(true)} />
        <UserSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} />
        <AdminFloatingButton />
        
        <div className="pt-24 pb-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold text-center mb-12">Shopping Cart</h1>

            {cart.length === 0 ? (
              <div className="text-center py-16">
                <div className="icon-shopping-bag text-6xl text-gray-300 mb-4 mx-auto"></div>
                <p className="text-xl text-[var(--text-light)] mb-6">Your cart is empty</p>
                <a href="collections.html" className="bg-[var(--primary-color)] text-white px-8 py-3 rounded-full font-medium hover:opacity-90 transition inline-block">
                  Continue Shopping
                </a>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-4 bg-white border border-gray-200 rounded-lg p-4 mb-4">
                      <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                        <p className="text-[var(--primary-color)] font-bold mb-2">₹{item.price}</p>
                        <div className="flex items-center gap-3">
                          <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 rounded-full border border-gray-300 hover:bg-gray-100">-</button>
                          <span className="font-medium">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 rounded-full border border-gray-300 hover:bg-gray-100">+</button>
                          <button onClick={() => removeItem(item.id)} className="ml-auto text-red-500 hover:text-red-700">
                            <div className="icon-trash-2 text-lg"></div>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-1">
                  <div className="bg-pink-50 rounded-lg p-6 sticky top-24">
                    <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span className="font-semibold">₹{total}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span className="font-semibold">Free</span>
                      </div>
                      <div className="border-t border-pink-200 pt-3 flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span className="text-[var(--primary-color)]">₹{total}</span>
                      </div>
                    </div>
                    <a href="checkout.html" className="block w-full bg-[var(--primary-color)] text-white text-center py-3 rounded-full font-medium hover:opacity-90 transition">
                      Proceed to Checkout
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('CartApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CartApp />);