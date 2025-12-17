import axios from "axios";
import React, { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";

const Monitoring = () => {
  const [plantData, setPlantData] = useState([]);
  const [type, setType] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState('');
  const [totalPages, setTotalPages] = useState(1);
  const fetchPlantDatabase = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const response = await axios.get(`http://localhost:8080/plant/nextCareDates/${user.id}?page=${currentPage}&search=${search}`);
      console.log(response.data);
      console.log(`http://localhost:8080/plant/nextCareDates/${user.id}?page=${currentPage}&search=${search}`);
      
      const data = response.data;
      setPlantData(data.plants);
      setTotalPages(response.data.totalPages || 1);

    } catch (error) {
      alert(`Error while getting data ${error}`);
    }
  };

  useEffect(() => {
    fetchPlantDatabase();
  }, [type, currentPage, search]);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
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
          <h1 className="text-3xl font-bold">Plants Monitoring</h1>
        </div>
      </header>
       <div className="flex items-center ml-6 mt-8 gap-2 border border-gray-300 w-full md:w-[30%] rounded-[8px] bg-white px-3 py-1">
        <FiSearch className="text-gray-500" />
        <input
          type="text"
          placeholder="Search Your Plants"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
          className="outline-none bg-transparent placeholder-gray-500 w-full"
        />
      </div>
      {plantData.length === 0 ? (
      <div className="w-[96%] mt-8 mx-auto text-center font-bold text-black">
        <p>No plant exist. Start by adding a new plant!</p>
      </div>
    ) :(<>
              {/* Desktop Table View */}
            <div className="w-[96%] mt-8 mx-auto hidden md:block border border-gray-300 mb-4 rounded">
              <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-black font-bold bg-white">
                  <tr>
                    <th className="px-6 py-3">Plant</th>
                    <th className="px-6 py-3">Type</th>
                    <th className="px-6 py-3">Next Water</th>
                    <th className="px-6 py-3">Next Fertilization</th>
                    <th className="px-6 py-3">Pruning</th>
                  </tr>
                </thead>
                <tbody>
                  {plantData.map((plant) => (
                    <tr
                      key={plant.plantId}
                      className="border-b border-gray-200 odd:bg-gray-100 even:bg-white"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-black font-bold">{plant.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-black">{plant.type}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {new Date(plant.nextWateringDate).toLocaleDateString("en-GB")}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {plant.nextFertilizationDate ?  new Date(plant.nextFertilizationDate).toLocaleDateString("en-GB") : 'No fertilization'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {new Date(plant.nextPruningDate).toLocaleDateString("en-GB")}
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
                  <h2 className="text-xl font-semibold">{plant.name}</h2>
                  <p className="text-gray-700">
                    <span className="font-semibold">Type:</span> {plant.type}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold">Next Water:</span>{" "}
                    {new Date(plant.nextWateringDate).toLocaleDateString("en-GB")}
                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold">Next Fertilization:</span>{" "}
                    {plant.nextFertilizationDate ? new Date(plant.nextFertilizationDate).toLocaleDateString("en-GB") : 'No fertilization'}

                  </p>
                  <p className="text-gray-700">
                    <span className="font-semibold">Pruning:</span>{" "}
                    {new Date(plant.nextPruningDate).toLocaleDateString("en-GB")}
                  </p>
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
    </div>
  );
};

export default Monitoring;
