import { useState } from "react";
import axios from "axios";
import plantData from '../data/plantData';

const EditPlantDialog = ({ plant, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    soil: plant.soil || "",
    growthStage: plant.growthStage || "",
    wateringInterval: plant.wateringInterval || "",
    fertilizationInterval: plant.fertilizationInterval || "",
    lastWateredAt: plant.lastWateredAt
      ? new Date(plant.lastWateredAt).toISOString().slice(0, 10)
      : "",
    lastFertilizedAt: plant.lastFertilizedAt
      ? new Date(plant.lastFertilizedAt).toISOString().slice(0, 10)
      : "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await axios.put(
        `http://localhost:8080/plant/editPlant/${plant._id}`,
        formData
      );
      if (response.data.success) {
        onUpdate();
        onClose();
      } else {
        setError(response.data.message || "Failed to update plant");
      }
    } catch (err) {
      console.error(err);
      setError("Error updating plant");
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 flex items-center bg-transparent  bg-opacity-30 justify-center z-50">
      <div className="modal bg-white rounded-lg p-6 w-[90%] max-w-md">
        <h2 className="text-xl font-semibold mb-4">Edit Plant</h2>
        {error && <div className="text-red-500 mb-2">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm font-medium">Soil:</label>
            <select
              name="soil"
              value={formData.soil}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            >
              <option value="">Select Soil</option>
              {plantData.soilTypes.map((soilType) => (
                <option key={soilType} value={soilType}>
                  {soilType}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Growth Stage:</label>
            <select
              name="growthStage"
              value={formData.growthStage}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            >
              <option value="">Select Growth Stage</option>
              {plantData.growthStages.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">
              Watering Interval (days):
            </label>
            <input
              type="number"
              name="wateringInterval"
              value={formData.wateringInterval}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">
              Fertilization Interval (days):
            </label>
            <input
              type="number"
              name="fertilizationInterval"
              value={formData.fertilizationInterval}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Last Watered At:</label>
            <input
              type="date"
              name="lastWateredAt"
              value={formData.lastWateredAt}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Last Fertilized At:</label>
            <input
              type="date"
              name="lastFertilizedAt"
              value={formData.lastFertilizedAt}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>
          <div className="flex justify-end space-x-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded border"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded bg-blue-600 text-white"
            >
              {loading ? "Updating..." : "Update Plant"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPlantDialog;
