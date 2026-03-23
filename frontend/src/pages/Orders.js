import { useEffect, useState } from "react";
import api from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");

  const loadOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data);
    } catch {
      setMessage("Please login to view orders");
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <div className="container">
      <h2>My Orders</h2>
      {message && <p>{message}</p>}
      {orders.map((order) => (
        <div key={order.id} className="card">
          <h4>Order #{order.id}</h4>
          <p>Total: {order.totalAmount}</p>
          <p>Date: {new Date(order.orderDate).toLocaleString()}</p>
          {order.orderItems.map((item) => (
            <div key={item.id}>
              {item.product.name} - Qty: {item.quantity}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Orders;
