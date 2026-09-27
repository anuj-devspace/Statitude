import React from 'react';

export default function GenericInfoModal({ isOpen, title, content, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay open" id="genericModal" aria-hidden="false">
      <div className="modal-dialog">
        <div className="modal-header">
          <h3 id="genericModalTitle">{title}</h3>
          <button className="modal-close-btn" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body" id="genericModalContent">
          {content}
        </div>
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose}>Understood</button>
        </div>
      </div>
    </div>
  );
}
