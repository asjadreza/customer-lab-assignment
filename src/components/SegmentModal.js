import React, { useState } from 'react';
import axios from 'axios';
import './SegmentModal.css';

const SegmentModal = ({ onClose }) => {
  const [isClosing, setIsClosing] = useState(false);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 300);
  };
  const [segmentName, setSegmentName] = useState('');
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [newSchemaValue, setNewSchemaValue] = useState('');

  const schemaOptions = [
    { value: 'first_name', label: 'First Name' },
    { value: 'last_name', label: 'Last Name' },
    { value: 'gender', label: 'Gender' },
    { value: 'age', label: 'Age' },
    { value: 'account_name', label: 'Account Name' },
    { value: 'city', label: 'City' },
    { value: 'state', label: 'State' }
  ];

  const getAvailableOptions = () => {
    const selectedValues = selectedSchemas.map(schema => schema.value);
    console.log(selectedValues)
    return schemaOptions.filter(option => !selectedValues.includes(option.value));
  };

  const handleAddSchema = () => {
    if (newSchemaValue && !selectedSchemas.find(schema => schema.value === newSchemaValue)) {
      const selectedOption = schemaOptions.find(option => option.value === newSchemaValue);
      if (selectedOption) {
        setSelectedSchemas([...selectedSchemas, selectedOption]);
        setNewSchemaValue('');
      }
    }
  };

  const handleRemoveSchema = (index) => {
    setSelectedSchemas(selectedSchemas.filter((_, i) => i !== index));
  };

  const handleSchemaChange = (index, newValue) => {
    const updatedSchemas = [...selectedSchemas];
    const selectedOption = schemaOptions.find(option => option.value === newValue);
    if (selectedOption) {
      updatedSchemas[index] = selectedOption;
      setSelectedSchemas(updatedSchemas);
    }
  };

  const handleSaveSegment = async () => {
    if (!segmentName.trim()) {
      alert("Please enter a segment name");
      return;
    }
  
    if (selectedSchemas.length === 0) {
      alert("Please add at least one schema");
      return;
    }
  
    const data = {
      segment_name: segmentName,
      schema: selectedSchemas.map((schema) => ({
        [schema.value]: schema.label,
      })),
    };
  
    try {
      const webhookUrl =
        "https://webhook.site/3f9daf34-b475-4591-9f55-aba068c323ee";
  
      // Using CORS proxy to bypass browser restrictions
      const corsProxy = "https://cors-anywhere.herokuapp.com/";
  
      const response = await axios.post(corsProxy + webhookUrl, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      console.log("Webhook response:", response.data);
  
      alert("Segment saved successfully!");
      handleClose();
    } catch (error) {
      console.error("Error saving segment:", error);
      alert("Error sending data. CORS proxy might be needed.");
    }
  };
  
  return (
    <div className="modal-overlay">
      <div className={`modal-content ${isClosing ? 'closing' : ''}`}>
        <div className="modal-header">
          <button className="back-button" onClick={handleClose}>←</button>
          <h2>Saving Segment</h2>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label htmlFor="segmentName">Enter the Name of the Segment</label>
            <input
              type="text"
              id="segmentName"
              value={segmentName}
              onChange={(e) => setSegmentName(e.target.value)}
              placeholder="Name of the segment"
            />
          </div>

          <p className="instruction-text">
            To save your segment, you need to add the schemas to build the query.
          </p>

          <div className="legend">
            <div className="legend-item">
              <span className="legend-dot green"></span>
              <span>-User Traits</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot red"></span>
              <span>-Group Traits</span>
            </div>
          </div>

          <div className="schema-container">
            {selectedSchemas.map((schema, index) => (
              <div key={index} className="schema-row">
                <span className={`schema-dot ${index % 2 === 0 ? 'green' : 'red'}`}></span>
                <select
                  value={schema.value}
                  onChange={(e) => handleSchemaChange(index, e.target.value)}
                  className="schema-select"
                >
                  {schemaOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <button
                  className="remove-btn"
                  onClick={() => handleRemoveSchema(index)}
                >
                  −
                </button>
              </div>
            ))}

            <div className="schema-row">
              <span className="schema-dot grey"></span>
              <select
                value={newSchemaValue}
                onChange={(e) => setNewSchemaValue(e.target.value)}
                className="schema-select"
              >
                <option value="">Add schema to segment</option>
                {getAvailableOptions().map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <button
                className="remove-btn"
                onClick={handleAddSchema}
                disabled={!newSchemaValue}
              >
                +
              </button>
            </div>

            <button
              className="add-schema-link"
              onClick={handleAddSchema}
              disabled={!newSchemaValue}
            >
              + Add new schema
            </button>
          </div>
        </div>

        <div className="modal-footer">
          <button className="save-btn" onClick={handleSaveSegment}>
            Save the Segment
          </button>
          <button className="cancel-btn" onClick={handleClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SegmentModal;
