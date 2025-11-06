function getOrders() {
  return JSON.parse(localStorage.getItem('orders') || '[]');
}

function createOrder(cartItems, customerInfo) {
  const orders = getOrders();
  const order = {
    id: `ORD${Date.now()}`,
    items: cartItems,
    customer: customerInfo,
    total: cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    status: 'pending',
    deliveryTime: '3-5 business days',
    createdAt: new Date().toISOString()
  };
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
  return order;
}

function updateOrderStatus(orderId, status) {
  const orders = getOrders();
  const order = orders.find(o => o.id === orderId);
  if (order) {
    order.status = status;
    localStorage.setItem('orders', JSON.stringify(orders));
  }
}