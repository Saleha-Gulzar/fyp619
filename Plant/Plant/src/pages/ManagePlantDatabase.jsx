import axios from "axios";
import React, { useEffect, useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { CgDetailsMore } from "react-icons/cg";
import { useNavigate } from "react-router-dom";

const ManagePlantDatabase = () => {
  const [plantData, setPlantData] = useState([]);
  const [type, setType] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");
  const [totalPages, setTotalPages] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    type: "",
    characteristics: "",
    preferredSoil: "",
    pruning: "",
    careInstructions: [],
  });

  const navigate = useNavigate();

  const fetchPlantDatabase = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/plant/database/${type}?page=${currentPage}&search=${search}`
      );
      if (res.data.success) {
        setPlantData(res.data.plants);
        setTotalPages(res.data.totalPages);
      }
    } catch (err) {
      alert("Error loading plants: " + err.message);
    }
  };

  useEffect(() => {
    fetchPlantDatabase();
  }, [type, currentPage, search]);

  const prevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));
  const nextPage = () => setCurrentPage((p) => p + 1);

  const typeFilter = ["All", "Fruit", "Vegetable", "Flower"];

  const openEdit = (plant) => {
    setSelectedPlant(plant);
    setEditForm({
      name: plant.name,
      type: plant.type,
      characteristics: plant.characteristics,
      preferredSoil: plant.preferredSoil,
      pruning: plant.pruning,
      careInstructions: plant.careInstructions,
    });
    setEditModalOpen(true);
  };

  const changeField = (k, v) =>
    setEditForm((f) => ({ ...f, [k]: v }));

  const changeInstruction = (i, k, v) => {
    const arr = [...editForm.careInstructions];
    arr[i] = { ...arr[i], [k]: v };
    setEditForm((f) => ({ ...f, careInstructions: arr }));
  };

  const saveEdit = async () => {
    try {
      await axios.put(
        `http://localhost:8080/plantDatabase/${selectedPlant._id}`,
        editForm
      );
      setEditModalOpen(false);
      fetchPlantDatabase();
    } catch (err) {
      alert("Update failed: " + err.message);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header
        className="h-56 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('branches.PNG')" }}
      >
        <h1 className="text-3xl font-bold text-white">
          Plants Database
        </h1>
      </header>

      {/* Filters */}
      <div className="px-6 py-4 flex flex-wrap items-center gap-4">
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setCurrentPage(1);
          }}
          className="p-2 border rounded focus:ring-2 focus:ring-green-400"
        >
          {typeFilter.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        <div className="flex items-center bg-white border border-gray-300 rounded px-3 py-2 flex-1 max-w-md">
          <FiSearch className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search Plants"
            className="flex-1 outline-none"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto px-6">
        <div className="min-w-full overflow-x-auto bg-white border border-gray-300 rounded">
          <table className="w-full text-left text-gray-600">
            <thead className="bg-gray-100 font-semibold">
              <tr>
                <th className="px-6 py-3">Plant</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Soil</th>
                <th className="px-6 py-3">Characteristics</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {plantData.map((p) => (
                <tr
                  key={p._id}
                  className="border-b even:bg-gray-50"
                >
                  <td className="px-6 py-4 font-medium">{p.name}</td>
                  <td className="px-6 py-4">{p.type}</td>
                  <td className="px-6 py-4">{p.preferredSoil}</td>
                  <td className="px-6 py-4">{p.characteristics}</td>
                  <td className="px-6 py-4 space-x-3">
                    <button
                      onClick={() => { console.log(p._id);
                       navigate(`/details/${p._id}`)}}
                      className="hover:text-blue-600"
                    >
                      <CgDetailsMore size={18} />
                    </button>
                    <button
                      onClick={() => openEdit(p)}
                      className="text-green-600 hover:underline"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {(totalPages || 0) > 1 && (
            <div className="flex items-center justify-between px-6 py-3 bg-white border-t border-gray-300">
              <button
                onClick={prevPage}
                disabled={currentPage === 1}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Previous
              </button>
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={nextPage}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center p-4">
          <div className="bg-white rounded shadow-xl w-full max-w-2xl max-h-full overflow-auto p-6 relative">
            <button
              onClick={() => setEditModalOpen(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
            >
              <FiX size={24} />
            </button>
            <h2 className="text-2xl font-bold mb-4">
              Edit {editForm.name}
            </h2>

            {/* Form */}
            <div className="space-y-4">
              <input
                className="w-full p-2 border rounded"
                placeholder="Characteristics"
                value={editForm.characteristics}
                onChange={(e) =>
                  changeField("characteristics", e.target.value)
                }
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  className="p-2 border rounded"
                  placeholder="Preferred Soil"
                  value={editForm.preferredSoil}
                  onChange={(e) =>
                    changeField("preferredSoil", e.target.value)
                  }
                />
                <input
                  className="p-2 border rounded"
                  type="number"
                  placeholder="Pruning Interval"
                  value={editForm.pruning}
                  onChange={(e) =>
                    changeField("pruning", e.target.value)
                  }
                />
              </div>

              {/* Care Instructions */}
              <div className="space-y-3">
                {editForm.careInstructions.map((inst, idx) => (
                  <div
                    key={idx}
                    className="border p-3 rounded space-y-2"
                  >
                    <select
                      className="w-full p-2 border rounded"
                      value={inst.growthStage}
                      onChange={(e) =>
                        changeInstruction(
                          idx,
                          "growthStage",
                          e.target.value
                        )
                      }
                    >
                      {[
                        "Seeding",
                        "Germination",
                        "Vegetative",
                        "Budding",
                        "Flowering",
                        "Fruiting",
                        "Mature",
                      ].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <input
                      className="w-full p-2 border rounded"
                      placeholder="Watering Schedule"
                      value={inst.wateringSchedule}
                      onChange={(e) =>
                        changeInstruction(
                          idx,
                          "wateringSchedule",
                          e.target.value
                        )
                      }
                    />
                    <input
                      className="w-full p-2 border rounded"
                      placeholder="Fertilization Plan"
                      value={inst.fertilizationPlan}
                      onChange={(e) =>
                        changeInstruction(
                          idx,
                          "fertilizationPlan",
                          e.target.value
                        )
                      }
                    />
                    <input
                      className="w-full p-2 border rounded"
                      placeholder="Pest Control"
                      value={inst.pestControl}
                      onChange={(e) =>
                        changeInstruction(
                          idx,
                          "pestControl",
                          e.target.value
                        )
                      }
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-end mt-4">
                <button
                  onClick={() => setEditModalOpen(false)}
                  className="px-4 py-2 mr-2 border rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={saveEdit}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagePlantDatabase;
