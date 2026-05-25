import React from "react";

const ConfirmPopup = ({ message, onConfirm, onCancel }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

      <div className="bg-white p-5 rounded-xl w-80 text-center">

        <h2 className="text-lg font-bold mb-4">
          {message}
        </h2>

        <div className="flex justify-between">

          <button
            onClick={onConfirm}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Yes
          </button>

          <button
            onClick={onCancel}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            No
          </button>

        </div>

      </div>

    </div>
  );
};

export default ConfirmPopup;