function Footer() {
  try {
    return (
      <footer className="bg-pink-50 py-12 px-4" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-[var(--primary-color)] mb-4">Fashion Story</h3>
              <p className="text-sm text-[var(--text-light)]">Where every outfit tells a story</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="flex flex-col gap-2">
                <a href="collections.html" className="text-sm text-[var(--text-light)] hover:text-[var(--primary-color)]">Collections</a>
                <a href="about.html" className="text-sm text-[var(--text-light)] hover:text-[var(--primary-color)]">About Us</a>
                <a href="contact.html" className="text-sm text-[var(--text-light)] hover:text-[var(--primary-color)]">Contact</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <div className="flex flex-col gap-2">
                <div className="text-sm text-[var(--text-light)]">
                  <p className="font-medium text-[var(--text-dark)]">Shipping</p>
                  <p>Free shipping pan India</p>
                  <p>Delivery: 4 business days</p>
                </div>
                <div className="text-sm text-[var(--text-light)] mt-2">
                  <p className="font-medium text-[var(--text-dark)]">Returns</p>
                  <p>10 day return policy</p>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/profile.php?id=61577213252893" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-[var(--primary-color)] hover:text-white transition">
                  <div className="icon-facebook text-lg"></div>
                </a>
                <a href="https://www.instagram.com/fashion_story2025" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-[var(--primary-color)] hover:text-white transition">
                  <div className="icon-instagram text-lg"></div>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-pink-200 pt-6 text-center">
            <p className="text-sm text-[var(--text-light)]">&copy; 2025 Fashion Story. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}