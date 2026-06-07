import React, { useState } from 'react';
import './MedicineForm.css'; // Importing separate CSS file

function MedicineForm({ onAddMedicine }) {
  const [formData, setFormData] = useState({
    name: '',
    desc: '',
    price: '',
    quantity: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.desc || !formData.price || !formData.quantity) return;

    onAddMedicine({
      name: formData.name,
      desc: formData.desc,
      price: parseFloat(formData.price),
      quantity: parseInt(formData.quantity)
    });

    setFormData({ name: '', desc: '', price: '', quantity: '' });
  };

  return (
    <section className="form-section">
      <h2 className="form-title">Add New Medicine</h2>
      <form onSubmit={handleSubmit} className="medicine-form">
        <input type="text" name="name" placeholder="Medicine Name" value={formData.name} onChange={handleChange} className="form-input" />
        <input type="text" name="desc" placeholder="Description" value={formData.desc} onChange={handleChange} className="form-input" />
        <input type="number" name="price" placeholder="Price ($)" value={formData.price} onChange={handleChange} className="form-input" />
        <input type="number" name="quantity" placeholder="Quantity Available" value={formData.quantity} onChange={handleChange} className="form-input" />
        <button type="submit" className="submit-btn">Add Item to Inventory</button>
      </form>
    </section>
  );
}

export default MedicineForm;