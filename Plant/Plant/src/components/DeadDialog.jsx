const DeadDialog = ({ onClose, onConfirm }) => {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
        <div className="bg-white p-6 md:w-[40%] rounded-lg shadow-lg">
          <h2 className="text-xl font-bold mb-4">Confirm Plant Status</h2>
          <p>Are you sure this plant is dead?</p>
          <div className="mt-6 flex justify-end space-x-4">
            <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded">
              No
            </button>
            <button onClick={onConfirm} className="px-4 py-2 bg-red-600 text-white rounded">
              Yes
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  export default DeadDialog;
  