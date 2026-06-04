import React from 'react'

const NotificationPopup = ({ message }) => {
    return (
        <div className="fixed top-22 right-5 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50">
            {message}
        </div>
    )
} 

export default NotificationPopup