function AdminApp() {
  try {
    const [user, setUser] = React.useState(null);
    const [activeSection, setActiveSection] = React.useState('dashboard');

    React.useEffect(() => {
      const currentUser = getCurrentUser();
      if (!currentUser) {
        window.location.href = 'login.html';
        return;
      }
      setUser(currentUser);
    }, []);

    if (!user) return null;

    return (
      <div className="flex min-h-screen bg-gray-50" data-name="admin" data-file="admin-app.js">
        <AdminSidebar activeSection={activeSection} setActiveSection={setActiveSection} user={user} />
        
        <div className="flex-1 ml-[var(--sidebar-width)]">
          <div className="p-8">
            {activeSection === 'dashboard' && <DashboardSection />}
            {activeSection === 'products' && <ProductsSection />}
            {activeSection === 'orders' && <OrdersSection />}
            {activeSection === 'inbox' && <InboxSection />}
            {activeSection === 'categories' && <CategoriesSection />}
            {activeSection === 'settings' && <SettingsSection />}
            {activeSection === 'account' && <AccountSection user={user} />}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AdminApp component error:', error);
    return null;
  }
}

function DashboardSection() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Dashboard Overview</h1>
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-600">Total Sales</h3>
            <div className="icon-dollar-sign text-xl text-green-600"></div>
          </div>
          <p className="text-3xl font-bold">₹1,24,500</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-600">Orders</h3>
            <div className="icon-shopping-cart text-xl text-blue-600"></div>
          </div>
          <p className="text-3xl font-bold">48</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-600">Products</h3>
            <div className="icon-package text-xl text-purple-600"></div>
          </div>
          <p className="text-3xl font-bold">8</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-600">Customers</h3>
            <div className="icon-users text-xl text-[var(--primary-color)]"></div>
          </div>
          <p className="text-3xl font-bold">124</p>
        </div>
      </div>
    </div>
  );
}

function ProductsSection() {
  const [products, setProducts] = React.useState([]);
  const [showForm, setShowForm] = React.useState(false);
  const [editingProduct, setEditingProduct] = React.useState(null);

  React.useEffect(() => {
    setProducts(getAllProducts());
  }, []);

  const handleDelete = (id) => {
    if (confirm('Delete this product?')) {
      deleteProduct(id);
      setProducts(getAllProducts());
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleSave = () => {
    setProducts(getAllProducts());
    setShowForm(false);
    setEditingProduct(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Manage Products</h1>
        <button onClick={() => setShowForm(true)} className="bg-[var(--primary-color)] text-white px-6 py-2 rounded-lg hover:opacity-90">Add Product</button>
      </div>
      
      {showForm && (
        <ProductForm 
          product={editingProduct} 
          onClose={() => { setShowForm(false); setEditingProduct(null); }} 
          onSave={handleSave} 
        />
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold mb-2">{product.name}</h3>
              <p className="text-[var(--primary-color)] font-bold mb-2">₹{product.price}</p>
              <p className="text-sm text-gray-600 mb-4">{product.category}</p>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(product)} className="flex-1 bg-blue-500 text-white py-2 rounded hover:opacity-90">Edit</button>
                <button onClick={() => handleDelete(product.id)} className="flex-1 bg-red-500 text-white py-2 rounded hover:opacity-90">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrdersSection() {
  const [orders, setOrders] = React.useState([]);

  React.useEffect(() => {
    setOrders(getOrders());
  }, []);

  const handleStatusChange = (orderId, status) => {
    updateOrderStatus(orderId, status);
    setOrders(getOrders());
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Orders</h1>
      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center text-gray-600">No orders yet</div>
        ) : (
          orders.map(order => (
            <div key={order.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg">Order #{order.id}</h3>
                  <p className="text-sm text-gray-600">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[var(--primary-color)]">₹{order.total}</p>
                  <p className="text-sm text-gray-600">Delivery: {order.deliveryTime}</p>
                </div>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium">Items: {order.items.map(i => i.name).join(', ')}</p>
              </div>
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium">Status:</label>
                <select 
                  value={order.status} 
                  onChange={(e) => handleStatusChange(order.id, e.target.value)}
                  className="border border-gray-300 rounded px-3 py-1"
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function InboxSection() {
  const [messages, setMessages] = React.useState([]);
  const [replyTo, setReplyTo] = React.useState(null);
  const [replyText, setReplyText] = React.useState('');

  React.useEffect(() => {
    const contactMessages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
    setMessages(contactMessages.reverse());
  }, []);

  const deleteMessage = (id) => {
    if (confirm('Delete this message?')) {
      const updated = messages.filter(m => m.id !== id);
      localStorage.setItem('contactMessages', JSON.stringify(updated.reverse()));
      setMessages(updated);
    }
  };

  const sendReply = (msg) => {
    const mailtoLink = `mailto:${msg.email}?subject=Re: Your message to Fashion Story&body=${encodeURIComponent(replyText)}`;
    window.location.href = mailtoLink;
    setReplyTo(null);
    setReplyText('');
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Inbox</h1>
      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center text-gray-600">No messages yet</div>
        ) : (
          messages.map(msg => (
            <div key={msg.id} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg">{msg.name}</h3>
                  <p className="text-sm text-gray-600">{msg.email}</p>
                  <p className="text-xs text-gray-500">{new Date(msg.createdAt).toLocaleString()}</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setReplyTo(msg.id)}
                    className="text-blue-500 hover:text-blue-700"
                  >
                    <div className="icon-reply text-lg"></div>
                  </button>
                  <button 
                    onClick={() => deleteMessage(msg.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <div className="icon-trash-2 text-lg"></div>
                  </button>
                </div>
              </div>
              <p className="text-gray-700 mb-4">{msg.message}</p>
              {replyTo === msg.id && (
                <div className="mt-4 pt-4 border-t">
                  <textarea 
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Type your reply..."
                    className="w-full px-3 py-2 border rounded mb-3"
                    rows="4"
                  />
                  <div className="flex gap-2">
                    <button 
                      onClick={() => sendReply(msg)}
                      className="bg-[var(--primary-color)] text-white px-4 py-2 rounded hover:opacity-90"
                    >
                      Send Reply
                    </button>
                    <button 
                      onClick={() => { setReplyTo(null); setReplyText(''); }}
                      className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function CategoriesSection() {
  const [categories, setCategories] = React.useState([]);
  const [showForm, setShowForm] = React.useState(false);
  const [editingCategory, setEditingCategory] = React.useState(null);
  const [formData, setFormData] = React.useState({ name: '', description: '' });

  React.useEffect(() => {
    const cats = JSON.parse(localStorage.getItem('categories') || '[]');
    if (cats.length === 0) {
      const defaultCategories = [
        { id: '1', name: 'Indian Wear', description: 'Traditional Indian clothing' },
        { id: '2', name: 'Western Wear', description: 'Modern western fashion' }
      ];
      localStorage.setItem('categories', JSON.stringify(defaultCategories));
      setCategories(defaultCategories);
    } else {
      setCategories(cats);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    let updatedCategories;
    if (editingCategory) {
      updatedCategories = categories.map(c => 
        c.id === editingCategory.id ? { ...c, ...formData } : c
      );
    } else {
      updatedCategories = [...categories, { id: Date.now().toString(), ...formData }];
    }
    setCategories(updatedCategories);
    localStorage.setItem('categories', JSON.stringify(updatedCategories));
    setShowForm(false);
    setEditingCategory(null);
    setFormData({ name: '', description: '' });
  };

  const handleDelete = (id) => {
    if (confirm('Delete this category?')) {
      const updated = categories.filter(c => c.id !== id);
      setCategories(updated);
      localStorage.setItem('categories', JSON.stringify(updated));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Categories</h1>
        <button onClick={() => setShowForm(true)} className="bg-[var(--primary-color)] text-white px-6 py-2 rounded-lg hover:opacity-90">Add Category</button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4">{editingCategory ? 'Edit' : 'Add'} Category</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea 
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-3 py-2 border rounded"
                rows="3"
                required
              />
            </div>
            <div className="flex gap-3">
              <button type="submit" className="bg-[var(--primary-color)] text-white px-6 py-2 rounded hover:opacity-90">Save</button>
              <button type="button" onClick={() => { setShowForm(false); setEditingCategory(null); setFormData({ name: '', description: '' }); }} className="bg-gray-300 px-6 py-2 rounded hover:bg-gray-400">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {categories.map(category => (
          <div key={category.id} className="bg-white rounded-lg shadow p-6">
            <h3 className="text-xl font-bold mb-2">{category.name}</h3>
            <p className="text-gray-600 mb-4">{category.description}</p>
            <div className="flex gap-2">
              <button onClick={() => { setEditingCategory(category); setFormData(category); setShowForm(true); }} className="bg-blue-500 text-white px-4 py-2 rounded hover:opacity-90">Edit</button>
              <button onClick={() => handleDelete(category.id)} className="bg-red-500 text-white px-4 py-2 rounded hover:opacity-90">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsSection() {
  const [settings, setSettings] = React.useState({
    storeName: 'Fashion Story',
    email: 'fashionstorycontactus@gmail.com',
    phone: '+91 79808 09095',
    address: 'Kolkata, India',
    shippingInfo: 'Free shipping pan India',
    deliveryTime: '4 business days',
    returnPolicy: '10 day return policy'
  });
  const [saved, setSaved] = React.useState(false);

  React.useEffect(() => {
    const stored = localStorage.getItem('storeSettings');
    if (stored) {
      setSettings(JSON.parse(stored));
    }
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem('storeSettings', JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Store Settings</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Store Name</label>
              <input 
                type="text" 
                value={settings.storeName}
                onChange={(e) => setSettings({...settings, storeName: e.target.value})}
                className="w-full px-4 py-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input 
                type="email" 
                value={settings.email}
                onChange={(e) => setSettings({...settings, email: e.target.value})}
                className="w-full px-4 py-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <input 
                type="text" 
                value={settings.phone}
                onChange={(e) => setSettings({...settings, phone: e.target.value})}
                className="w-full px-4 py-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Address</label>
              <input 
                type="text" 
                value={settings.address}
                onChange={(e) => setSettings({...settings, address: e.target.value})}
                className="w-full px-4 py-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Shipping Info</label>
              <input 
                type="text" 
                value={settings.shippingInfo}
                onChange={(e) => setSettings({...settings, shippingInfo: e.target.value})}
                className="w-full px-4 py-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Delivery Time</label>
              <input 
                type="text" 
                value={settings.deliveryTime}
                onChange={(e) => setSettings({...settings, deliveryTime: e.target.value})}
                className="w-full px-4 py-2 border rounded"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Return Policy</label>
            <textarea 
              value={settings.returnPolicy}
              onChange={(e) => setSettings({...settings, returnPolicy: e.target.value})}
              className="w-full px-4 py-2 border rounded"
              rows="3"
            />
          </div>
          <button type="submit" className="bg-[var(--primary-color)] text-white px-8 py-3 rounded-lg hover:opacity-90">
            {saved ? 'Settings Saved!' : 'Save Settings'}
          </button>
        </form>
      </div>
    </div>
  );
}

function AccountSection({ user }) {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Account Details</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <p className="text-lg">{user.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <p className="text-lg">{user.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminApp />);