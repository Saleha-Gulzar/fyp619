import { useState, useEffect } from 'react';
import { IoMdArrowRoundBack } from "react-icons/io";
import { useParams, useNavigate } from 'react-router-dom';

const PlantDetails = () => {
  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlantData = async () => {
      setLoading(true);
      try {
        const response = await fetch(`http://localhost:8080/plant/getPlant/${id}`);
        const data = await response.json();
        if (data.success) {
          setPlant(data.plant);
        }
      } catch (error) {
        console.error('Error fetching plant data:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPlantData();
    }
  }, [id]);

  if (loading) return <p className="text-center text-gray-500">Loading...</p>;
  if (!plant) return <p className="text-center text-red-500">Failed to load plant data.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white relative">
      <button
        className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 cursor-pointer flex"
        onClick={() => navigate(-1)}
      >
        <IoMdArrowRoundBack size={28} /> Back
      </button>

      <h1 className="text-3xl font-bold text-green-700 mb-4">{plant.name}</h1>
      <p className="text-gray-700 mb-2">
        Type: <span className="font-medium">{plant.type}</span>
      </p>
      <p className="text-gray-700 mb-4">{plant.characteristics}</p>

      <h2 className="text-2xl font-semibold text-green-600 mb-3">Care Instructions</h2>
      <div className="space-y-4">
        {plant.careInstructions.map((care) => (
          <div key={care._id} className="p-4 border rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold text-gray-800">{care.growthStage}</h3>
            <p className="text-gray-600">
              <strong>Watering:</strong> {care.wateringSchedule}
            </p>
            <p className="text-gray-600">
              <strong>Fertilization:</strong> {care.fertilizationPlan}
            </p>
            <p className="text-gray-600">
              <strong>Pest Control:</strong> {care.pestControl}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlantDetails;
