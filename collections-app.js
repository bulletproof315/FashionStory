function CollectionsApp() {
  try {
    const [user, setUser] = React.useState(null);
    const [products, setProducts] = React.useState([]);

    React.useEffect(() => {
      const currentUser = getCurrentUser();
      setUser(currentUser);
      setProducts(getAllProducts());
    }, []);

    const indianWear = products.filter(p => p.category === 'indian');
    const westernWear = products.filter(p => p.category === 'western');

    return (
      <div className="min-h-screen bg-white" data-name="collections" data-file="collections-app.js">
        <Navbar user={user} />
        <AdminFloatingButton />
        
        <div className="pt-24 pb-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-bold text-center mb-4">Our Collections</h1>
            <p className="text-center text-[var(--text-light)] mb-16">Discover the perfect blend of tradition and modernity</p>

            <section className="mb-20">
              <h2 className="text-4xl font-bold mb-8">Indian Wear</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {indianWear.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-4xl font-bold mb-8">Western Wear</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {westernWear.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          </div>
        </div>

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('CollectionsApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<CollectionsApp />);