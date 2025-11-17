import React from "react";

const ConfirmModal = ({ onConfirmDelete, closeModal }) => {
  return (
    <>
      <div className="bg-black/70 absolute top-0 left-0 z-10 h-[180vh] w-full"></div>
      <div className="bg-amber-50 text-black text-center w-1/3 h-40 rounded fixed z-10 top-1/4 left-1/3 border border-gray-400">
        <h3 className="mt-10 py-5">Are You Sure Want to Delete them all?</h3>
        <div className="flex justify-around mb-24 ">
          <button
            onClick={onConfirmDelete}
            className="bg-gray-400 text-white px-2 py-1 rounded"
          >
            Yes
          </button>
          <button
            onClick={closeModal}
            className="bg-red-700 text-white px-2 py-1 rounded"
          >
            close
          </button>
        </div>
      </div>
    </>
  );
};

export default ConfirmModal;
