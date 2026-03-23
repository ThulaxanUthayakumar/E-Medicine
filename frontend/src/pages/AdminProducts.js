import { useState } from "react";
import api from "../services/api";

function AdminProducts() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    imageUrl: "https://via.placeholder.com/150",
    description: ""
  });
  const [message, setMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/products", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      });
      setMessage("Product added successfully");
      setForm({
        name: "",
        category: "",
        price: "",
        stock: "",
        imageUrl: "https://via.placeholder.com/150",
        description: ""
      });
    } catch {
      setMessage("Only admin can add products");
    }
  };

  return (
    <div className="container form-box">
      <h2>Admin - Add Product</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        <input placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
        <input placeholder="Image URL" value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} />
        <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button type="submit">Add Product</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default AdminProducts;
