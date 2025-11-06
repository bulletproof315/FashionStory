function CheckoutApp() {
  try {
    const [user, setUser] = React.useState(null);
    const [sidebarOpen, setSidebarOpen] = React.useState(false);
    const [cart, setCart] = React.useState([]);
    const [formData, setFormData] = React.useState({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      paymentMethod: 'cod'
    });
    const [orderPlaced, setOrderPlaced] = React.useState(false);

    React.useEffect(() => {
      const currentUser = getCurrentUser();
      setUser(currentUser);
      const cartData = JSON.parse(localStorage.getItem('cart') || '[]');
      
      if (cartData.length === 0) {
        window.location.href = 'cart.html';
      }
      setCart(cartData);

      if (currentUser) {
        setFormData(prev => ({
          ...prev,
          fullName: currentUser.name,
          email: currentUser.email
        }));
      }
    }, []);

    const handleSubmit = (e) => {
      e.preventDefault();
      
      const order = {
        id: `ORD${Date.now()}`,
        items: cart,
        customer: formData,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        status: 'pending',
        deliveryTime: '4 business days',
        createdAt: new Date().toISOString()
      };

      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      orders.push(order);
      localStorage.setItem('orders', JSON.stringify(orders));
      localStorage.setItem('cart', JSON.stringify([]));

      setOrderPlaced(true);
    };

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (orderPlaced) {
      return (
        <div className="min-h-screen bg-white">
          <Navbar user={user} onSidebarToggle={() => setSidebarOpen(true)} />
          <UserSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} />
          <div className="pt-24 pb-16 px-4">
            <div className="max-w-2xl mx-auto text-center">
              <div className="bg-green-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <div className="icon-check text-4xl text-green-600"></div>
              </div>
              <h1 className="text-4xl font-bold mb-4">Order Placed Successfully!</h1>
              <p className="text-lg text-gray-600 mb-8">Thank you for your purchase. Your order will be delivered in 4 business days.</p>
              <a href="index.html" className="inline-block bg-[var(--primary-color)] text-white px-8 py-3 rounded-full font-medium hover:opacity-90">
                Continue Shopping
              </a>
            </div>
          </div>
          <Footer />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-white">
        <Navbar user={user} onSidebarToggle={() => setSidebarOpen(true)} />
        <UserSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} />
        <AdminFloatingButton />
        
        <div className="pt-24 pb-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-12">Checkout</h1>

            <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white border rounded-lg p-6">
                  <h2 className="text-2xl font-bold mb-4">Billing Information</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Full Name*</label>
                      <input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full px-3 py-2 border rounded" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email*</label>
                      <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-3 py-2 border rounded" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Phone*</label>
                      <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-3 py-2 border rounded" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">City*</label>
                      <input type="text" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} className="w-full px-3 py-2 border rounded" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">State*</label>
                      <input type="text" value={formData.state} onChange={(e) => setFormData({...formData, state: e.target.value})} className="w-full px-3 py-2 border rounded" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Pincode*</label>
                      <input type="text" value={formData.pincode} onChange={(e) => setFormData({...formData, pincode: e.target.value})} className="w-full px-3 py-2 border rounded" required />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1">Address*</label>
                      <textarea value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full px-3 py-2 border rounded" rows="3" required />
                    </div>
                  </div>
                </div>

                <div className="bg-white border rounded-lg p-6">
                  <h2 className="text-2xl font-bold mb-4">Payment Method</h2>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-3 border rounded cursor-pointer hover:bg-gray-50">
                      <input type="radio" name="payment" value="cod" checked={formData.paymentMethod === 'cod'} onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})} />
                      <div className="icon-banknote text-xl"></div>
                      <span className="font-medium">Cash on Delivery</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-pink-50 rounded-lg p-6 sticky top-24">
                  <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
                  <div className="space-y-3 mb-4">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span>{item.name} x {item.quantity}</span>
                        <span className="font-semibold">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-pink-200 pt-3 mb-4">
                    <div className="flex justify-between mb-2">
                      <span>Subtotal</span>
                      <span className="font-semibold">₹{total}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Shipping</span>
                      <span className="font-semibold text-green-600">Free</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold pt-2 border-t border-pink-200">
                      <span>Total</span>
                      <span className="text-[var(--primary-color)]">₹{total}</span>
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-[var(--primary-color)] text-white py-3 rounded-full font-medium hover:opacity-90">
                    Place Order
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('CheckoutApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CheckoutApp />);