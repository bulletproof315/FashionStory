function AdminSidebar({ activeSection, setActiveSection, user }) {
  try {
    const menuItems = [
      { id: 'dashboard', label: 'Dashboard Overview', icon: 'layout-dashboard' },
      { id: 'products', label: 'Manage Products', icon: 'package' },
      { id: 'orders', label: 'Orders', icon: 'shopping-cart' },
      { id: 'inbox', label: 'Inbox', icon: 'mail' },
      { id: 'categories', label: 'Categories', icon: 'grid-3x3' },
      { id: 'settings', label: 'Settings', icon: 'settings' },
      { id: 'account', label: 'Account Details', icon: 'user' }
    ];

    const handleLogout = () => {
      logout();
      window.location.href = 'index.html';
    };

    return (
      <div className="fixed left-0 top-0 h-screen w-[var(--sidebar-width)] bg-pink-50 border-r border-pink-200 flex flex-col" data-name="admin-sidebar" data-file="components/AdminSidebar.js">
        <div className="p-6 border-b border-pink-200">
          <h2 className="text-2xl font-bold text-[var(--primary-color)]">Fashion Story</h2>
          <p className="text-sm text-gray-600 mt-1">Admin Panel</p>
          <a href="index.html" className="mt-4 flex items-center gap-2 text-sm text-gray-700 hover:text-[var(--primary-color)] transition">
            <div className="icon-arrow-left text-lg"></div>
            <span>Back to Home</span>
          </a>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                activeSection === item.id
                  ? 'bg-[var(--primary-color)] text-white'
                  : 'text-gray-700 hover:bg-pink-100'
              }`}
            >
              <div className={`icon-${item.icon} text-lg`}></div>
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-pink-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[var(--primary-color)] flex items-center justify-center text-white font-semibold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-gray-600">{user.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition">
            <div className="icon-log-out text-lg"></div>
            <span>Logout</span>
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AdminSidebar component error:', error);
    return null;
  }
}