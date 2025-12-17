import { FaPlus } from "react-icons/fa6";
import { PiDotsThreeVerticalBold } from "react-icons/pi";
import { IoFilterSharp } from "react-icons/io5";
import { FiSearch } from "react-icons/fi";
import { AiOutlineThunderbolt } from "react-icons/ai";
import { RxPencil1 } from "react-icons/rx";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { WiCloud } from "react-icons/wi";
import RecommendationDialog from "../components/Recommendations";
import EditPlantDialog from "../components/EditPlant";
import { FaRegBell } from "react-icons/fa6";

const Home = () => {
  const [plantData, setPlantData] = useState([]);
  const [counts, setCounts] = useState({
    total: 0,
    vegetable: 0,
    flower: 0,
    fruit: 0,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [showEditPlant, setShowEditPlant] = useState(false);
  const [plantToEdit, setPlantToEdit] = useState(null);  
  const user = JSON.parse(localStorage.getItem("user"));
  const [needs, setNeeds] = useState({
    watering: [],
    fertilization: []
  });
  const [showNotifications, setShowNotifications] = useState(false);
  const [rainChance, setRainChance] = useState(null);
  const fetchUserPlants = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/plant/getPlants/${user.id}?page=${currentPage}&search=${search}&typeFilter=${typeFilter}`,
        {
          headers: {
            "Authorization": `${user.jwtToken}`
          }
        }
      );

      if (response.data.success) {
        console.log(response.data);
        
        setPlantData(response.data.data);
        setCounts(response.data.counts);
        setTotalPages(response.data.totalPages || 1);
        setNeeds(response.data.needs);
      }
    } catch (error) {
      console.error("Error fetching plant data:", error);
    }
  };

  useEffect(() => {
    fetchUserPlants();
    fetchRainChance(); 
  }, [currentPage, search, typeFilter]);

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

  const handleEdit = (plant) => {
    setPlantToEdit(plant);
    setShowEditPlant(true);
  };

  const panelRef = useRef(null);
const API_KEY = `bd68a957ef67512fb5f05b03d27a2ad0`;
const fetchRainChance = async () => {
  try {
    const loc = user.location || localStorage.getItem("location");
    if (!loc) return;

    // 1) Get forecast for location by city name
    const { data: fc } = await axios.get(
      "https://api.openweathermap.org/data/2.5/forecast",
      { params: { q: loc, appid: API_KEY, units: "metric" } }
    );

    // 2) Take the first forecast slot's PoP
    const nextSlot = fc.list?.[0] || {};
    const pop = nextSlot.pop ?? 0;
    setRainChance(Math.round(pop * 100));
  } catch (err) {
    console.error("Failed to load rain chance", err);
  }
};

  const anyAlerts =
    needs.watering.length > 0 || needs.fertilization.length > 0;

    const markWatered = async (plantId) => {
      try {
        await axios.post(
          `http://localhost:8080/plant/watered/${user.id}/${plantId}`,
          {},
          { headers: { Authorization: user.jwtToken } }
        );
        setNeeds((n) => ({
          ...n,
          watering: n.watering.filter((p) => p._id !== plantId),
        }));
      } catch (err) {
        console.error("Water update failed", err);
      }
    };
  
    const markFertilized = async (plantId) => {
      try {
        await axios.post(
          `http://localhost:8080/plant/fertilized/${user.id}/${plantId}`,
          {},
          { headers: { Authorization: user.jwtToken } }
        );
        setNeeds((n) => ({
          ...n,
          fertilization: n.fertilization.filter((p) => p._id !== plantId),
        }));
      } catch (err) {
        console.error("Fertilize update failed", err);
      }
    };

  return (
    <div className="relative h-full w-full overflow-y-auto">
      {/* Header Section */}
      <div className="w-[96%] mt-6 mx-auto flex flex-col md:flex-row justify-between items-center">
        <div>
          <h1 className="font-[750] text-2xl">Welcome back, {user.name}</h1>
          <span className="text-gray-600">Grow, nurture, and thrive with personalized plant care and community support.</span>
        </div>

        <div className="mt-4 md:mt-0 flex items-center space-x-4 relative">
        {rainChance !== null && (
          <div className="flex items-center bg-white/50 px-3 py-1 rounded-full text-sm font-medium">
            <WiCloud className="text-3xl mr-1 text-blue-600" />
            {rainChance}%
          </div>
        )}
          <button
            aria-label="notifications"
            onClick={() => setShowNotifications((v) => !v)}
            className="relative focus:outline-none"
          >
            <FaRegBell className="text-2xl" />
            {anyAlerts && <span className="absolute top-0 right-0 w-2 h-2 bg-red-600 rounded-full" />}
          </button>

          <Link
            to="/addPlant"
            className="flex items-center gap-2 bg-blue-600 text-white rounded p-2 hover:bg-blue-700"
          >
            <FaPlus /> Add Plant
          </Link>

          {showNotifications && (
            <div
              ref={panelRef}
              className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto bg-white border border-gray-200 rounded-lg shadow-lg z-50 top-full"
            >
              <div className="p-4 space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Need Watering</h3>
                  {needs.watering.length === 0 ? (
                    <p className="text-gray-500">No plants need water</p>
                  ) : (
                    needs.watering.map((p) => (
                      <div key={p._id} className="flex justify-between items-center p-2 bg-gray-50 rounded mb-2">
                        <span>{p.name}</span>
                        <button
                          onClick={() => markWatered(p._id)}
                          className="px-2 py-1 text-white bg-green-500 rounded hover:bg-green-600 text-sm"
                        >
                          Done
                        </button>
                      </div>
                    ))
                  )}
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Needs Fertilization</h3>
                  {needs.fertilization.length === 0 ? (
                    <p className="text-gray-500">No plants need fertilization.</p>
                  ) : (
                    needs.fertilization.map((p) => (
                      <div key={p._id} className="flex justify-between items-center p-2 bg-gray-50 rounded mb-2">
                        <span>{p.name}</span>
                        <button
                          onClick={() => markFertilized(p._id)}
                          className="px-2 py-1 text-white bg-green-500 rounded hover:bg-green-600 text-sm"
                        >
                          Done
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
       {/* Statistics Cards */}
     <div className="w-[96%] mt-8 mx-auto flex flex-wrap gap-4">
       {[
         { id: 1, title: "Total Plants", total: counts.total },
         { id: 2, title: "Fruit Plants", total: counts.fruit },
         { id: 3, title: "Vegetable Plants", total: counts.vegetable },
         { id: 4, title: "Flower Plants", total: counts.flower },
       ].map((data) => (
         <div
           key={data.id}
           className="w-full md:w-[23.8%] p-4 border border-gray-200 bg-gray-50 rounded-xl flex flex-col justify-between"
         >
           <div className="flex w-full justify-between items-center">
             <span className="font-semibold">{data.title}</span>
           </div>
           <span className="text-[1.5rem] font-semibold mt-4">{data.total}</span>
         </div>
       ))}
     </div>
     <div className="w-[96%] mt-8 mx-auto flex flex-col md:flex-row md:justify-between md:items-center gap-4">
       <select
         value={typeFilter}
         onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}
         className="w-full md:w-auto p-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
       >
         {["All", "Fruit", "Vegetable", "Flower"].map((option) => (
           <option key={option} value={option}>
             {option}
           </option>
         ))}
       </select>
       <div className="flex items-center gap-2 border border-gray-300 w-full md:w-[30%] rounded-[8px] bg-white px-3 py-1">
         <FiSearch className="text-gray-500" />
         <input
           type="text"
           placeholder="Search Your Plants"
           value={search}
           onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
           className="outline-none bg-transparent placeholder-gray-500 w-full"
         />
       </div>
     </div>
      {counts.total === 0 ? (
      <div className="w-[96%] mt-8 mx-auto text-center font-bold text-black">
        <p>No plant exist. Start by adding a new plant!</p>
      </div>
    ) : (
    <> 
    
     {/* Filters and Search */}
    

     {/* Plants Table for Desktop */}
     <div className="w-[96%] mt-8 mx-auto hidden md:block border border-gray-300 mb-4 rounded">
       <table className="w-full text-sm text-left text-gray-500">
         <thead className="text-xs text-black font-bold">
           <tr>
             <th className="px-6 py-3">Plant</th>
             <th className="px-6 py-3">Age</th>
             <th className="px-6 py-3">Type</th>
             <th className="px-6 py-3">Soil</th>
             <th className="px-6 py-3">Growth Stage</th>
             <th className="px-6 py-3">Watering Interval</th>
             <th className="px-6 py-3">Fertilization Interval</th>
             <th className="px-6 py-3">Actions</th>
           </tr>
         </thead>
         <tbody>
           {plantData.map((plant) => (
             <tr
               key={plant._id}
               className="border-b border-gray-200 odd:bg-gray-100 even:bg-white"
             >
               <td className="px-6 py-4 whitespace-nowrap text-black font-bold">{plant.name}</td>
               <td className="px-6 py-4 whitespace-nowrap">{plant.calculatedAge}</td>
               <td className="px-6 py-4 whitespace-nowrap">{plant.type}</td>
               <td className="px-6 py-4 whitespace-nowrap">{plant.soil}</td>
               <td className="px-6 py-4 whitespace-nowrap">{plant.growthStage}</td>
               <td className="px-6 py-4 whitespace-nowrap">{plant.wateringInterval} days</td>
               <td className="px-6 py-4 whitespace-nowrap">{plant.fertilizationInterval} days</td>
               <td
                 onClick={() => handleEdit(plant)}
                 className="px-6 py-4 cursor-pointer flex justify-center items-center whitespace-nowrap"
               >
                 <RxPencil1 />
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

     {/* Plants Cards for Mobile */}
     <div className="w-[96%] mt-8 mx-auto grid grid-cols-1 gap-4 md:hidden">
       {plantData.map((plant) => (
         <div key={plant._id} className="border border-gray-300 rounded-lg p-4 bg-white shadow">
           <div className="flex justify-between items-center mb-2">
             <h2 className="text-lg font-semibold">{plant.name}</h2>
             <button onClick={() => handleEdit(plant)} className="text-gray-600">
               <RxPencil1 />
             </button>
           </div>
           <p><span className="font-semibold">Age:</span> {plant.calculatedAge}</p>
           <p><span className="font-semibold">Type:</span> {plant.type}</p>
           <p><span className="font-semibold">Soil:</span> {plant.soil}</p>
           <p><span className="font-semibold">Growth Stage:</span> {plant.growthStage}</p>
           <p><span className="font-semibold">Watering Interval:</span> {plant.wateringInterval} days</p>
           <p><span className="font-semibold">Fertilization Interval:</span> {plant.fertilizationInterval} days</p>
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
     </div></>)}

      {showEditPlant && plantToEdit && (
        <EditPlantDialog
          plant={plantToEdit}
          onClose={() => setShowEditPlant(false)}
          onUpdate={fetchUserPlants}
        />
      )}
    </div>
  );
};

export default Home;
