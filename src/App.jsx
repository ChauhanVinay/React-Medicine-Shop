
// import './App.css'
import { useState } from 'react';
import InventoryList from './components/InventoryList';
import MedicineForm from './components/MedicineForm';
import AiAssistant from './components/AiAssistant';

function App() {

  //our initial data
  const [medicines, setMedicines] = useState([
    { id: 1, name: 'Paracetmol', desc: 'Fever reducer', price: 10, quantity: 5},
    { id: 2, name: 'Ibuprofen', desc: 'Pain reliever', price: 15, quantity: 2 }
  ]);

  //Handler to inject data
  const addMedicine = (newMedData) => {
   const secureObject = {
    id: Date.now(),
    ...newMedData
   };
    setMedicines([...medicines, secureObject]);
  };

  //Handler to decrement quantities
  const buyMedicine = (id, qualityToDeduct) => {
    setMedicines(prevMeds => 
      prevMeds.map(med => 
        med.id === id
     ? { ...med, quantity: Math.max(0, med.quantity - quantityToDeduct) }
       : med
      )
    );
  };

  return (
   <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '20px', fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f9f9f9' }}>
    
    {/* Structural Title Header Banner */}
      <header style={{ textAlign: 'center', marginBottom: '40px', padding: '20px', background: 'linear-gradient(135deg, #4f46e5, #06b6d4)', color: 'white', borderRadius: '12px' }}>
        <h1 style={{ margin: 0 }}>MedManager Pro</h1>
        <p style={{ margin: '5px 0 0', opacity: 0.9 }}>Admin Panel & Stock Quantity Dashboard</p>
      </header>

      {/* Grid container partitioning main actions layout from the independent AI chatbot column */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <div>
          {/* Form handling entry changes */}
          <MedicineForm onAddMedicine={addMedicine}/>

          {/* Componets presenting current database record */}
          <InventoryList medicines={medicines} onBuy={buyMedicine}/>
          </div>

          {/* Sidebar displaying on AI features */}
          <AiAssistant medicines={medicines} />

    </div>
    </div>
  );
};

export default App
