function SignupApp() {
  try {
    const [formData, setFormData] = React.useState({ name: '', email: '', password: '' });
    const [error, setError] = React.useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      const result = signup(formData.name, formData.email, formData.password);
      if (result.success) {
        window.location.href = 'index.html';
      } else {
        setError(result.message);
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100 flex items-center justify-center px-4" data-name="signup" data-file="signup-app.js">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <h1 className="text-4xl font-bold text-center mb-2 text-[var(--text-dark)]">Join Us</h1>
          <p className="text-center text-[var(--text-light)] mb-8">Create your account</p>
          
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm">
              {error}
            </div>
          )}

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
              <label className="block text-sm font-medium mb-2">Password</label>
              <input 
                type="password" 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[var(--primary-color)]"
                required
              />
            </div>
            <button type="submit" className="w-full bg-[var(--primary-color)] text-white py-3 rounded-full font-medium hover:opacity-90 transition">
              Sign Up
            </button>
          </form>

          <p className="text-center mt-6 text-sm text-[var(--text-light)]">
            Already have an account? <a href="login.html" className="text-[var(--primary-color)] hover:underline font-medium">Login</a>
          </p>
          <p className="text-center mt-4">
            <a href="index.html" className="text-sm text-[var(--text-light)] hover:text-[var(--primary-color)]">← Back to Home</a>
          </p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('SignupApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<SignupApp />);