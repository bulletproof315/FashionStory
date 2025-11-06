class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">Reload Page</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [user, setUser] = React.useState(null);
    const [sidebarOpen, setSidebarOpen] = React.useState(false);

    React.useEffect(() => {
      const currentUser = getCurrentUser();
      setUser(currentUser);
    }, []);

    return (
      <div className="min-h-screen bg-white" data-name="home" data-file="app.js">
        <Navbar user={user} onSidebarToggle={() => setSidebarOpen(true)} />
        <UserSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} user={user} />
        <AdminFloatingButton />
        
        <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-pink-100">
          <div className="text-center px-4">
            <h1 className="text-5xl md:text-7xl font-bold text-[var(--text-dark)] mb-6">
              Where Every Outfit<br/>Tells a Story
            </h1>
            <p className="text-xl text-[var(--text-light)] mb-8 max-w-2xl mx-auto">
              Discover the perfect blend of Indian elegance and Western chic in our curated collection
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href="collections.html" className="btn-primary">View Collections</a>
              <a href="about.html" className="btn-secondary">Our Story</a>
            </div>
          </div>
        </section>

        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Why Choose Fashion Story?</h2>
            <p className="text-lg text-[var(--text-light)] mb-12 max-w-3xl mx-auto">
              We celebrate the beauty of fusion fashion, offering handpicked pieces that honor tradition while embracing contemporary style
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6">
                <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-4">
                  <div className="icon-sparkles text-2xl text-[var(--primary-color)]"></div>
                </div>
                <h3 className="text-xl font-semibold mb-3">Quality Fabrics</h3>
                <p className="text-[var(--text-light)]">Premium materials that feel as good as they look</p>
              </div>
              <div className="p-6">
                <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-4">
                  <div className="icon-heart text-2xl text-[var(--primary-color)]"></div>
                </div>
                <h3 className="text-xl font-semibold mb-3">Timeless Designs</h3>
                <p className="text-[var(--text-light)]">Pieces that transcend trends and seasons</p>
              </div>
              <div className="p-6">
                <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-4">
                  <div className="icon-truck text-2xl text-[var(--primary-color)]"></div>
                </div>
                <h3 className="text-xl font-semibold mb-3">Fast Delivery</h3>
                <p className="text-[var(--text-light)]">Quick shipping to bring style to your doorstep</p>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);