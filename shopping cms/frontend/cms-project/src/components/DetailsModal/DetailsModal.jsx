import React, { useEffect } from 'react';
import './DetailsModal.css'

export default function DetailsModal({onHide, children}) {

    useEffect(() => {
        const chekKey = (event) => {
            console.log(event)
            if (event.keyCode === 27) {
                onHide()
            }
        }
        
        window.addEventListener('keydown', chekKey)

        return () => window.removeEventListener('keydown', chekKey)
    })

    return (
        <div className="modal-parent active">
            <div className="details-modal modal-parent active">
                {children}
            </div>
        </div>
    );
}