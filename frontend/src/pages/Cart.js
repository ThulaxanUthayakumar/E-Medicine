import { useEffect, useState } from "react";
import api from "../services/api";

function Cart() {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("");

  const loadCart = async () => {
    try {
      const res = await api.get("/cart");
      setItems(res.data);
    } catch {
      setMessage("Please login to view cart");
    }
  };

  const removeItem = async (id) => {
    await api.delete(`/cart/${id}`);
    loadCart();
  };

  const placeOrder = async () => {
    try {
      await api.post("/orders");
      setMessage("Order placed successfully");
      loadCart();
    } catch (error) {
      setMessage(error?.response?.data || "Unable to place order");
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="container">
      <h2>Cart</h2>
      {message && <p>{message}</p>}
      {items.map((item) => (
        <div key={item.id} className="card">
          <h4>{item.product.name}</h4>
          <p>Quantity: {item.quantity}</p>
          <p>Price: {item.product.price}</p>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
      <h3>Total: {total}</h3>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
}

export default Cart;
