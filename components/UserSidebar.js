function UserSidebar({ isOpen, onClose, user }) {
  try {
    const [cart, setCart] = React.useState([]);

    React.useEffect(() => {
      if (isOpen) {
        const cartData = JSON.parse(localStorage.getItem('cart') || '[]');
        setCart(cartData);
      }
    }, [isOpen]);

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-50" data-name="user-sidebar" data-file="components/UserSidebar.js">
        <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        <div className="absolute left-0 top-0 h-full w-80 bg-white shadow-xl overflow-y-auto">
          <div className="p-6 border-b">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-[var(--primary-color)]">My Account</h2>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                <div className="icon-x text-2xl"></div>
              </button>
            </div>
            {user && (
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[var(--primary-color)] bg-opacity-20 flex items-center justify-center">
                  <span className="text-xl font-bold text-[var(--primary-color)]">{user.name.charAt(0).toUpperCase()}</span>
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
              </div>
            )}
          </div>

          <div className="p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <div className="icon-shopping-bag text-xl"></div>
              Shopping Cart ({cart.length})
            </h3>
            {cart.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Your cart is empty</p>
            ) : (
              <div>
                <div className="space-y-3 mb-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-3 pb-3 border-b">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{item.name}</h4>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        <p className="text-sm font-bold text-[var(--primary-color)]">₹{item.price * item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-pink-50 p-4 rounded-lg mb-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-[var(--primary-color)]">₹{total}</span>
                  </div>
                </div>
                <a href="cart.html" className="block w-full bg-[var(--primary-color)] text-white text-center py-3 rounded-full font-medium hover:opacity-90 transition">
                  View Full Cart
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('UserSidebar component error:', error);
    return null;
  }
}