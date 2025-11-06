function AboutApp() {
  try {
    const [user, setUser] = React.useState(null);

    React.useEffect(() => {
      const currentUser = getCurrentUser();
      setUser(currentUser);
    }, []);

    return (
      <div className="min-h-screen bg-white" data-name="about" data-file="about-app.js">
        <Navbar user={user} />
        <AdminFloatingButton />
        
        <div className="pt-24 pb-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-center mb-8">Our Story</h1>
            
            <div className="prose max-w-none">
              <p className="text-lg text-[var(--text-light)] mb-6 leading-relaxed">
                Fashion Story was born from a simple vision: to celebrate the rich heritage of Indian fashion while embracing the elegance of Western style. We believe that every woman deserves to express her unique identity through clothing that tells her story.
              </p>
              
              <p className="text-lg text-[var(--text-light)] mb-6 leading-relaxed">
                Our journey began in 2023 when our founder recognized a gap in the market for fashion that seamlessly blends traditional craftsmanship with contemporary design. We work directly with skilled artisans and modern designers to curate collections that honor both worlds.
              </p>

              <h2 className="text-3xl font-bold mt-12 mb-6">Our Philosophy</h2>
              <p className="text-lg text-[var(--text-light)] mb-6 leading-relaxed">
                At Fashion Story, we believe in fusion fashion - where the ornate beauty of Indian wear meets the clean lines of Western design. Each piece in our collection is carefully selected to ensure it represents quality, comfort, and timeless style.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mt-12">
                <div className="bg-pink-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold mb-4">Our Values</h3>
                  <ul className="space-y-3 text-[var(--text-light)]">
                    <li className="flex items-start gap-2">
                      <div className="icon-check text-[var(--primary-color)] mt-1"></div>
                      <span>Authenticity in every design</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="icon-check text-[var(--primary-color)] mt-1"></div>
                      <span>Quality over quantity</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="icon-check text-[var(--primary-color)] mt-1"></div>
                      <span>Sustainable practices</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="icon-check text-[var(--primary-color)] mt-1"></div>
                      <span>Customer satisfaction first</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-pink-50 p-8 rounded-lg">
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-[var(--text-light)]">
                    To empower women through fashion that celebrates their unique stories, bridging cultures and styles with elegance and grace.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('AboutApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AboutApp />);
