import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

const ConfirmModal = ({
    show,
    title = 'Confirm Action',
    message = 'Are you sure you want to proceed?',
    onConfirm,
    onCancel,
    confirmText = 'Proceed',
    cancelText = 'Cancel',
    type = 'danger'
}) => {
    if (!show) return null;

    return (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                    <div className="modal-header border-0 bg-light p-4">
                        <div className="d-flex align-items-center gap-3">
                            <div className={`bg-${type} bg-opacity-10 text-${type} p-2 rounded-3`}>
                                <AlertTriangle size={24} />
                            </div>
                            <h5 className="modal-title fw-bold mb-0">{title}</h5>
                        </div>
                        <button type="button" className="btn-close" onClick={onCancel} aria-label="Close"></button>
                    </div>
                    <div className="modal-body p-4 pt-2">
                        <p className="text-muted mb-0">{message}</p>
                    </div>
                    <div className="modal-footer border-0 p-4 pt-0">
                        <button
                            type="button"
                            className="btn btn-light px-4 py-2 rounded-pill fw-bold text-muted"
                            onClick={onCancel}
                        >
                            {cancelText}
                        </button>
                        <button
                            type="button"
                            className={`btn btn-${type} px-4 py-2 rounded-pill fw-bold shadow-sm`}
                            onClick={onConfirm}
                        >
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;
