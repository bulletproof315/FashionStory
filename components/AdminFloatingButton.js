function AdminFloatingButton() {
  try {
    const [user, setUser] = React.useState(null);
    const [showMenu, setShowMenu] = React.useState(false);

    React.useEffect(() => {
      const currentUser = getCurrentUser();
      setUser(currentUser);
    }, []);

    if (!user || user.email !== 'gteknology@gmail.com') {
      return null;
    }

    return (
      <div className="fixed bottom-6 right-6 z-50" data-name="admin-floating" data-file="components/AdminFloatingButton.js">
        {showMenu && (
          <div className="absolute bottom-16 right-0 bg-white rounded-lg shadow-xl p-4 w-64 mb-2">
            <div className="space-y-2">
              <a href="admin.html" className="flex items-center gap-3 px-4 py-3 hover:bg-pink-50 rounded-lg transition">
                <div className="icon-layout-dashboard text-lg text-[var(--primary-color)]"></div>
                <span className="font-medium">Admin Dashboard</span>
              </a>
              <button onClick={() => setShowMenu(false)} className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded">
                Close
              </button>
            </div>
          </div>
        )}
        <button 
          onClick={() => setShowMenu(!showMenu)}
          className="w-14 h-14 rounded-full bg-purple-600 text-white shadow-lg hover:bg-purple-700 transition flex items-center justify-center"
        >
          <div className="icon-shield text-2xl"></div>
        </button>
      </div>
    );
  } catch (error) {
    console.error('AdminFloatingButton component error:', error);
    return null;
  }
}