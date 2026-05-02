import React from "react";

const ConfirmDialog = ({ isOpen, onConfirm, onCancel, name }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl animate-in">
        <div className="text-5xl mb-3">🗑️</div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">Delete Employee?</h3>
        <p className="text-sm text-gray-500 mb-6">
          Are you sure you want to delete <span className="font-semibold text-gray-700">{name}</span>? This action cannot be undone.
        </p>
        <div className="flex gap-3 justify-center">
          <button onClick={onCancel} className="px-5 py-2 rounded-lg border border-gray-300 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition">Cancel</button>
          <button onClick={onConfirm} className="px-5 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold text-sm shadow transition">Yes, Delete</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
