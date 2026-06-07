import React from 'react';
import './InventoryList.css'; // Importing separate CSS file

function InventoryList({ medicines, onBuy }) {
  return (
    <section className="inventory-section">
      <h2 className="inventory-title">Current Inventory</h2>
      
      {medicines.length === 0 ? (
        <p className="empty-message">No stocks listed. Add a medicine above to get started.</p>
      ) : (
        <div className="inventory-container">
          {medicines.map((med) => (
            <div 
              key={med.id} 
              className={`medicine-card ${med.quantity === 0 ? 'out-of-stock-card' : ''}`}
            >
              <div>
                <h3 className="med-name">{med.name}</h3>
                <p className="med-desc">{med.desc}</p>
                <span className="med-price">${med.price.toFixed(2)}</span>
              </div>
              
              <div className="stock-status-wrapper">
                <div className="status-container">
                  {med.quantity === 0 ? (
                    <span className="out-of-stock-badge">Out of Stock</span>
                  ) : (
                    <span className="in-stock-label">In Stock: {med.quantity}</span>
                  )}
                </div>
                
                <div className="btn-group">
                  <button onClick={() => onBuy(med.id, 1)} disabled={med.quantity < 1} className="buy-btn">Buy 1</button>
                  <button onClick={() => onBuy(med.id, 2)} disabled={med.quantity < 2} className="buy-btn">Buy 2</button>
                  <button onClick={() => onBuy(med.id, 3)} disabled={med.quantity < 3} className="buy-btn">Buy 3</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default InventoryList;