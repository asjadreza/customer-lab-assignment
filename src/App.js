import React, { useState } from 'react';
import './App.css';
import SegmentModal from './components/SegmentModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSaveSegment = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="App">
      <div className="main-container">
        <div className="header">
          <button className="back-button">←</button>
          <h1>View Audience</h1>
        </div>
        
        <div className="content">
          <button 
            className="save-segment-btn"
            onClick={handleSaveSegment}
          >
            Save segment
          </button>
        </div>
      </div>

      {isModalOpen && (
        <SegmentModal onClose={handleCloseModal} />
      )}
    </div>
  );
}

export default App;
