import axios from "axios";
import React, { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { CgDetailsMore } from "react-icons/cg";

const PlantDatabase = () => {
  const [plantData, setPlantData] = useState([]);
  const [type, setType] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState('');
  const [totalPages, setTotalPages] = useState(null);
  const navigate = useNavigate();

  const fetchPlantDatabase = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/plant/database/${type}?page=${currentPage}&search=${search}`
      );
      const data = response.data;
      if (data.success) {
        setPlantData(data.plants);
        setTotalPages(data.totalPages);
      }
    } catch (error) {
      alert(`Error while getting data ${error}`);
    }
  };

  useEffect(() => {
    fetchPlantDatabase();
  }, [type, currentPage, search]);

  const handleNextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));
  };

  const typeFilter = ['All', 'Fruit', 'Vegetable', 'Flower'];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header
        className="h-56 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('branches.PNG')",
        }}
      >
        <div className="w-full h-full bg-opacity-40 flex items-center justify-center">
          <h1 className="text-3xl font-bold">Plants Database</h1>
        </div>
      </header>

      {/* Filters */}
      <div className="w-[96%] mt-8 mx-auto flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <select
          onChange={(e) => {
            setType(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full md:w-[10%] p-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          {typeFilter.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <div className="flex items-center gap-2 border border-gray-300 w-full md:w-[30%] rounded-[8px] bg-white px-3 py-1">
          <FiSearch className="text-gray-500" />
          <input
            type="text"
            placeholder="Search Plants"
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="outline-none bg-transparent placeholder-gray-500 w-full"
          />
        </div>
      </div>

      {/* Desktop Table */}
      <div className="w-[96%] mt-8 mx-auto hidden md:block border border-gray-300 mb-4 rounded">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-black font-bold">
            <tr>
              <th className="px-6 py-3">Plant</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Soil</th>
              <th className="px-6 py-3 break-words">Characteristics</th>
              <th className="px-6 py-3">Details</th>
            </tr>
          </thead>
          <tbody>
            {plantData.map((plant) => (
              <tr
                key={plant._id}
                className="border-b border-gray-200 odd:bg-gray-100 even:bg-white"
              >
                <td className="px-6 py-4 whitespace-nowrap text-black font-bold">{plant.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-black">{plant.type}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {plant.preferredSoil}
                </td>
                <td className="px-6 py-4 text-black break-words max-w-[250px]">
                  {plant.characteristics}
                </td>

                <td
                  onClick={() => navigate(`/details/${plant._id}`)}
                  className="px-6 py-4 cursor-pointer flex justify-center items-center whitespace-nowrap"
                >
                  <CgDetailsMore />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {totalPages >= 1 && (
          <div className="flex items-center justify-between px-6 py-3 bg-white border-t border-gray-300">
            <div className="text-sm text-gray-700">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className={`bg-white cursor-pointer border rounded border-gray-300 py-1 px-2 mr-4 ${
                  currentPage === 1 ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                }`}
              >
                Previous
              </button>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className={`bg-white cursor-pointer border rounded border-gray-300 py-1 px-2 mr-4 ${
                  currentPage === totalPages
                    ? "opacity-50 cursor-not-allowed"
                    : "cursor-pointer"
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

      {/* Mobile Cards */}
      <div className="w-[96%] mt-8 mx-auto grid grid-cols-1 gap-4 md:hidden">
        {plantData.map((plant) => (
          <div
            key={plant._id}
            className="border border-gray-300 rounded-lg p-4 bg-white shadow"
          >
            <h2 className="text-xl font-semibold mb-2">{plant.name}</h2>
            <p>
              <span className="font-semibold">Type:</span> {plant.type}
            </p>
            <p>
              <span className="font-semibold">Soil:</span> {plant.preferredSoil}
            </p>
            <p>
              <span className="font-semibold">Characteristics:</span>{" "}
              {plant.characteristics}
            </p>
            <button
              onClick={() => navigate(`/details/${plant._id}`)}
              className="mt-2 flex items-center justify-center bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            >
              <CgDetailsMore className="mr-2" /> Details
            </button>
          </div>
        ))}
        {totalPages >= 1 && (
          <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-300">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className={`bg-white cursor-pointer border rounded border-gray-300 py-1 px-2 ${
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
              className={`bg-white cursor-pointer border rounded border-gray-300 py-1 px-2 ${
                currentPage === totalPages ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlantDatabase;
