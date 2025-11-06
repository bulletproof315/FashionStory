function Navbar({ user, onSidebarToggle }) {
  try {
    const [cartCount, setCartCount] = React.useState(0);

    React.useEffect(() => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
    }, []);

    const handleLogout = () => {
      logout();
      window.location.href = 'index.html';
    };

    return (
      <nav className="fixed top-0 w-full bg-white shadow-sm z-50" data-name="navbar" data-file="components/Navbar.js">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {user && (
              <button onClick={onSidebarToggle} className="text-gray-700 hover:text-[var(--primary-color)]">
                <div className="icon-menu text-2xl"></div>
              </button>
            )}
            <a href="index.html" className="text-2xl font-bold text-[var(--primary-color)]">Fashion Story</a>
          </div>
          
          <div className="hidden md:flex gap-8 items-center">
            <a href="index.html" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] transition">Home</a>
            <a href="collections.html" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] transition">Collections</a>
            <a href="about.html" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] transition">About</a>
            <a href="contact.html" className="text-[var(--text-dark)] hover:text-[var(--primary-color)] transition">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="cart.html" className="relative">
              <div className="icon-shopping-bag text-xl text-[var(--text-dark)]"></div>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[var(--primary-color)] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </a>
            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-[var(--text-dark)]">Hi, {user.name}</span>
                {user.email === 'gteknology@gmail.com' && (
                  <a href="admin.html" className="text-sm text-[var(--text-dark)] hover:text-[var(--primary-color)] font-medium">Admin Panel</a>
                )}
                <button onClick={handleLogout} className="text-sm text-[var(--primary-color)] hover:underline">Logout</button>
              </div>
            ) : (
              <a href="login.html" className="btn-primary text-sm px-4 py-2">Login</a>
            )}
          </div>
        </div>
      </nav>
    );
  } catch (error) {
    console.error('Navbar component error:', error);
    return null;
  }
}