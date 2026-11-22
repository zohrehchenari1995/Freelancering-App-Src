import React from "react";

function ConfirmDelete({ resourceName, onClose, onConfirm, disabled }) {
  return (
    <div>
      <h2 className="font-bold text-base mb-8">
        آیا از حذف {resourceName} مطمئن هستید؟
      </h2>

      <div className="flex justify-between items-center  gap-x-16">
        <button
          className="btn btn--primary flex-1"
          onClick={onClose}
          disabled={disabled}
        >
          لغو
        </button>
        <button 
        className="btn btn--danger flex-1 sm:text-sm md:text-base lg:text-lg  
        py-3 px-4 mt-2 rounded-lg"
        onClick={onConfirm}
        disabled={disabled}

        >
          تایید
        </button>
      </div>
    </div>
  );
}

export default ConfirmDelete;
