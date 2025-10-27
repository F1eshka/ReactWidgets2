import React from 'react';

export default function ErrorModal({ message, onClose }) {
  return (
    <div className="error-modal-container">
      <span>{message}</span>
      {}
      <button onClick={onClose} className="close-button">&times;</button>
    </div>
  );
}
