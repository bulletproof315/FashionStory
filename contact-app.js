function ContactApp() {
  try {
    const [user, setUser] = React.useState(null);
    const [formData, setFormData] = React.useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = React.useState(false);

    React.useEffect(() => {
      const currentUser = getCurrentUser();
      setUser(currentUser);
    }, []);

    const handleSubmit = (e) => {
      e.preventDefault();
      
      const messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
      messages.push({
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('contactMessages', JSON.stringify(messages));
      
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setFormData({ name: '', email: '', message: '' });
    };

    return (
      <div className="min-h-screen bg-white" data-name="contact" data-file="contact-app.js">
        <Navbar user={user} />
        <AdminFloatingButton />
        
        <div className="pt-24 pb-16 px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-5xl font-bold text-center mb-4">Contact Us</h1>
            <p className="text-center text-[var(--text-light)] mb-16">We'd love to hear from you</p>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary-color)]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary-color)]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Message</label>
                    <textarea 
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      rows="5"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary-color)]"
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="w-full bg-[var(--primary-color)] text-white py-3 rounded-full font-medium hover:opacity-90 transition">
                    {submitted ? 'Message Sent!' : 'Send Message'}
                  </button>
                </form>
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-6">Store Details</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
                      <div className="icon-map-pin text-xl text-[var(--primary-color)]"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Address</h3>
                      <p className="text-[var(--text-light)]">Kolkata, India</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
                      <div className="icon-phone text-xl text-[var(--primary-color)]"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-[var(--text-light)]">+91 79808 09095</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
                      <div className="icon-mail text-xl text-[var(--primary-color)]"></div>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-[var(--text-light)]">fashionstorycontactus@gmail.com</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12">
                  <h3 className="font-semibold mb-4">Follow Us</h3>
                  <div className="flex gap-4">
                    <a href="https://www.facebook.com/profile.php?id=61577213252893" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center hover:bg-[var(--primary-color)] hover:text-white transition">
                      <div className="icon-facebook text-xl"></div>
                    </a>
                    <a href="https://www.instagram.com/fashion_story2025" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center hover:bg-[var(--primary-color)] hover:text-white transition">
                      <div className="icon-instagram text-xl"></div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    );
  } catch (error) {
    console.error('ContactApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ContactApp />);