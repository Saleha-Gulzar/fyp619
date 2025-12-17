import axios from "axios";
import React, { useEffect, useState } from "react";
import { AiOutlineThunderbolt } from "react-icons/ai";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import { GiDeadWood } from "react-icons/gi";
import RecommendationDialog from "../components/Recommendations";
import DeadDialog from "../components/DeadDialog";

const Tracking = () => {
  const [plantData, setPlantData] = useState([]);
  const [type, setType] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [recommendationData, setRecommendationData] = useState(null);
  const [showDeadDialog, setShowDeadDialog] = useState(false);
  const [deadPlantId, setDeadPlantId] = useState(null);


  const fetchPlantDatabase = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const response = await axios.get(`http://localhost:8080/growth/${user.id}?page=${currentPage}`);
      const data = response.data;
      console.log(data);
      
      setPlantData(data.plants);
      setTotalPages(response.data.totalPages || 1);
      
    } catch (error) {
      alert(`Error while getting data ${error}`);
    }
  };
console.log(plantData.length);

  useEffect(() => {
    fetchPlantDatabase();
  }, [type, currentPage]);

  const handleNextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const handleGrowthUpdate = async (plantId, updateType) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const url = `http://localhost:8080/growth/${user.id}/${plantId}`;
      let body = {};
      if (updateType === "increased") {
        body = { increased: true };
      } else if (updateType === "decreased") {
        body = { decreased: true };
      } else if (updateType === "dead") {
        body = { dead: true };
      }
      await axios.post(url, body);
      fetchPlantDatabase();
    } catch (error) {
      console.error("Failed to update growth: ", error);
    }
  };

  const handleRecommendations = async (plantId) => {
    try {
      const response = await axios.get(
        `http://localhost:8080/plant/recommendations/${plantId}`
      );
      if (response.data.success) {
        setRecommendationData(response.data.recommendations);
        setShowRecommendations(true);
      } else {
        console.error("No recommendations found or unsuccessful response.");
      }
    } catch (error) {
      console.error("Error fetching recommendations: ", error);
    }
  };

  const handleDead = (plantId) => {
    console.log(plantId);
    
    setDeadPlantId(plantId);
    setShowDeadDialog(true);
  };
  

  const closeRecommendations = () => {
    setShowRecommendations(false);
    setRecommendationData(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header
        className="h-56 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('branches.PNG')",
        }}
      >
        <div className="w-full h-full  flex items-center justify-center">
          <h1 className="text-3xl font-bold ">Plants Tracking</h1>
        </div>
      </header>
      {plantData.length === 0 ? (
      <div className="w-[96%] mt-8 mx-auto text-center font-bold text-black">
        <p>No plant exist. Start by adding a new plant!</p>
      </div>
    ) : ( <>
              {/* Desktop Table View */}
      <div className="w-[96%] mt-8 mx-auto hidden md:block border border-gray-300 mb-4 rounded">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 bg-white">
            <tr>
              <th className="px-6 py-3">Plant</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3 text-center">Growth Increased</th>
              <th className="px-6 py-3 text-center">Growth Decreased</th>
              <th className="px-6 py-3 text-center">Dead</th>
              <th className="px-6 py-3 text-center">Status</th>
              <th className="px-6 py-3 text-center">Recommendations</th>
            </tr>
          </thead>
          <tbody>
            {plantData.map((plant) => (
              <tr
                key={plant.plantId}
                className="border-b border-gray-200 odd:bg-gray-100 even:bg-white"
              >
                <td className="px-6 py-4 whitespace-nowrap text-black font-bold">
                  {plant.plant}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-black">
                  {plant.type}
                </td>
                <td
                  className={`px-6 py-4 whitespace-nowrap text-center cursor-pointer text-green-700`}
                  onClick={() => handleGrowthUpdate(plant.plantId, 'increased')
                  }
                >
                  <FaArrowUp />
                </td>
                <td
                  className={`px-6 py-4 whitespace-nowrap text-center cursor-pointer text-red-700`}
                  onClick={() => handleGrowthUpdate(plant.plantId, 'decreased')
                  }
                >
                  <FaArrowDown />
                </td>
                <td
                  className={`px-6 py-4 whitespace-nowrap text-center cursor-pointer text-red-700`}
                  onClick={() => handleDead(plant.plantId)
                  }
                >
                  <GiDeadWood />
                </td>
                <td
                  className={`px-6 py-4 whitespace-nowrap text-center cursor-pointer ${
                    plant.status === 'Increasing'
                      ? 'text-green-700'
                      : plant.status === 'Decreasing'
                      ? 'text-red-700'
                      : plant.status === 'Stable'
                      ? 'text-blue-500'
                      : 'text-gray-500'
                  }`}
                >
                  {plant.status}
                </td>
                <td
                  onClick={() => handleRecommendations(plant.plantId)
                  }
                  className={`px-6 py-4 text-red-700 cursor-pointer flex justify-center items-center whitespace-nowrap`}
                >
                  <AiOutlineThunderbolt />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-3 bg-white border-t border-gray-300">
          <div className="text-sm text-gray-700">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className={`bg-white border rounded border-gray-300 py-1 px-2 mr-4 ${
                currentPage === 1 ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              Previous
            </button>
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className={`bg-white border rounded border-gray-300 py-1 px-2 ${
                currentPage === totalPages ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              Next
            </button>
          </div>
          <div className="flex space-x-2">
            Page {currentPage} of {totalPages}
          </div>
        </div>
        )}
      </div>

      {/* Mobile Card View */}
      <div className="w-[96%] mt-8 mx-auto grid grid-cols-1 gap-4 md:hidden">
        {plantData.map((plant) => (
          <div
            key={plant.plantId}
            className="border border-gray-300 rounded-lg p-4 bg-white shadow"
          >
            <h2 className="text-xl font-semibold">{plant.plant}</h2>
            <p className="text-gray-700">Type: {plant.type}</p>
            <div className="flex justify-between mt-4">
              <div
                onClick={() => handleGrowthUpdate(plant.plantId, "increased")
                }
                className={`flex flex-col items-center cursor-pointer text-green-700`}
              >
                <FaArrowUp />
                <span className="text-xs">Increase</span>
              </div>
              <div
                onClick={() => handleGrowthUpdate(plant.plantId, "decreased")
                }
                className={`flex flex-col items-center cursor-pointer text-red-700`}
              >
                <FaArrowDown />
                <span className="text-xs">Decrease</span>
              </div>
              <div
                onClick={() => handleDead(plant.plantId) }
                className={`flex flex-col items-center cursor-pointer text-red-700`}
              >
                <GiDeadWood />
                <span className="text-xs">Dead</span>
              </div>
            </div>
            <div className="mt-4 flex justify-between items-center">
              <span
                className={`font-semibold ${
                  plant.status === "Increasing"
                    ? "text-green-700"
                    : plant.status === "Decreasing"
                    ? "text-red-700"
                    : plant.status === "Stable"
                    ? "text-blue-500"
                    : "text-gray-500"
                }`}
              >
                Status: {plant.status}
              </span>
              <div
                onClick={() => handleRecommendations(plant.plantId)
                }
                className={`cursor-pointer text-red-700`}
              >
                <AiOutlineThunderbolt />
              </div>
            </div>
          </div>
        ))}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-300">
            <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className={`bg-white border rounded border-gray-300 py-1 px-2 ${
              currentPage === 1 ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
            }`}
          >
            Previous
          </button>
          <div className="text-sm text-gray-700">
            Page {currentPage} of {totalPages}
          </div>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className={`bg-white border rounded border-gray-300 py-1 px-2 ${
              currentPage === totalPages ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
            }`}
          >
            Next
          </button>
          </div>
        )}
      </div>
        </>)}
      {showRecommendations && recommendationData && (
        <RecommendationDialog
          recommendation={recommendationData}
          onClose={closeRecommendations}
        />
      )}

      {showDeadDialog && (
        <DeadDialog
          onClose={() => {
            setShowDeadDialog(false);
            setDeadPlantId(null);
          }}
          onConfirm={() => {
            handleGrowthUpdate(deadPlantId, "dead");
            setShowDeadDialog(false);
            setDeadPlantId(null);
          }}
        />
      )}

    </div>
  );
};

export default Tracking;
