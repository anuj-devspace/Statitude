import React from 'react';
import { Compass } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast || !toast.show) return null;

  return (
    <div className="toast-container" id="toastContainer" aria-live="polite">
      <div className="toast show" id="actionToast">
        <div className="toast-icon">
          <div className="spinner-ring"></div>
          <Compass size={18} className="toast-lucide-icon" />
        </div>
        <div className="toast-body">
          <h5 className="toast-title" id="toastTitle">{toast.title}</h5>
          <p className="toast-message" id="toastMessage">{toast.message}</p>
        </div>
        <button
          className="toast-close"
          id="toastCloseBtn"
          aria-label="Close notification"
          onClick={onClose}
        >
          &times;
        </button>
        <div className="toast-progress-bar" id="toastProgressBar"></div>
      </div>
    </div>
  );
}
