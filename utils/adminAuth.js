const ADMIN_CREDENTIALS = {
  email: 'gteknology@gmail.com',
  password: 'mydreamcometrue315'
};

function isAdmin(user) {
  if (!user) return false;
  return user.email === ADMIN_CREDENTIALS.email;
}

function adminLogin(email, password) {
  if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
    const adminUser = {
      id: 'admin_001',
      name: 'Admin',
      email: 'gteknology@gmail.com',
      role: 'admin'
    };
    localStorage.setItem('currentUser', JSON.stringify(adminUser));
    return { success: true, user: adminUser };
  }
  return { success: false, message: 'Invalid admin credentials' };
}