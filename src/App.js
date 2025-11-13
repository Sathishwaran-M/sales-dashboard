import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [sales, setSales] = useState([]);
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [saleDate, setSaleDate] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const savedSales = JSON.parse(localStorage.getItem("salesData"));
    if (savedSales) setSales(savedSales);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("salesData", JSON.stringify(sales));
  }, [sales]);

  const addSale = (e) => {
    e.preventDefault();
    if (!productName || !quantity || !price || !saleDate) return;

    const newSale = {
      id: editId ? editId : Date.now(),
      product_name: productName,
      quantity: parseInt(quantity),
      price: parseFloat(price),
      sale_date: saleDate,
    };

    if (editId) {
      setSales(
        sales.map((sale) => (sale.id === editId ? newSale : sale))
      );
      setEditId(null);
    } else {
      setSales([...sales, newSale]);
    }

    setProductName("");
    setQuantity("");
    setPrice("");
    setSaleDate("");
  };

  const deleteSale = (id) => {
    setSales(sales.filter((sale) => sale.id !== id));
  };

  const editSale = (sale) => {
    setProductName(sale.product_name);
    setQuantity(sale.quantity);
    setPrice(sale.price);
    setSaleDate(sale.sale_date);
    setEditId(sale.id);
  };

  const filteredSales = sales.filter((s) =>
    s.product_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <h1>🛒 Sales Dashboard (React Only)</h1>

      <div className="form-container">
        <form onSubmit={addSale}>
          <input
            type="text"
            placeholder="Product Name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            type="date"
            value={saleDate}
            onChange={(e) => setSaleDate(e.target.value)}
          />
          <button type="submit">{editId ? "Update" : "Add"} Sale</button>
        </form>
      </div>

      <input
        type="text"
        className="search"
        placeholder="🔍 Search by product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredSales.map((sale) => (
            <tr key={sale.id}>
              <td>{sale.product_name}</td>
              <td>{sale.quantity}</td>
              <td>₹{sale.price.toFixed(2)}</td>
              <td>{sale.sale_date}</td>
              <td>
                <button onClick={() => editSale(sale)}>✏️ Edit</button>
                <button onClick={() => deleteSale(sale.id)}>🗑️ Delete</button>
              </td>
            </tr>
          ))}
          {filteredSales.length === 0 && (
            <tr>
              <td colSpan="5">No records found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
