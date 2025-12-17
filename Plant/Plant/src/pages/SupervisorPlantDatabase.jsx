import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiPlus, FiX, FiTrash2 } from 'react-icons/fi';

const GROWTH_STAGES = [
  "Seeding", "Germination", "Vegetative",
  "Budding", "Flowering", "Fruiting", "Mature"
];

export default function SupervisorPlantsDatabase() {
  const [plants, setPlants] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({
    name: '',
    type: '',
    characteristics: '',
    preferredSoil: '',
    pruning: '',
    careInstructions: []
  });

  const load = async () => {
    const { data } = await axios.get('http://localhost:8080/plantDatabase/new');
    setPlants(data.plants);
  };

  useEffect(() => { load(); }, []);

  const openAdd = p => {
    setSelected(p);
    setForm({
      name: p.name,
      type: p.type,
      characteristics: '',
      preferredSoil: '',
      pruning: '',
      careInstructions: [{
        growthStage: GROWTH_STAGES[0],
        wateringSchedule: '',
        fertilizationPlan: '',
        pestControl: ''
      }]
    });
    setModalOpen(true);
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleInstructionChange = (idx, field, value) => {
    setForm(f => {
      const ci = [...f.careInstructions];
      ci[idx] = { ...ci[idx], [field]: value };
      return { ...f, careInstructions: ci };
    });
  };

  const addStage = () => {
    setForm(f => ({
      ...f,
      careInstructions: [
        ...f.careInstructions,
        { growthStage: GROWTH_STAGES[0], wateringSchedule: '', fertilizationPlan: '', pestControl: '' }
      ]
    }));
  };

  const removeStage = idx => {
    setForm(f => ({
      ...f,
      careInstructions: f.careInstructions.filter((_, i) => i !== idx)
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const payload = {
      name: form.name,
      type: form.type,
      characteristics: form.characteristics,
      preferredSoil: form.preferredSoil,
      pruning: Number(form.pruning),
      careInstructions: form.careInstructions
    };
    await axios.post('http://localhost:8080/plantDatabase/add', payload);
    setModalOpen(false);
    load();
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">New Plants</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {plants.map(p => (
          <div key={p._id} className="border rounded-lg p-4 flex flex-col justify-between shadow hover:shadow-lg">
            <div>
              <h2 className="text-xl font-semibold">{p.name}</h2>
              <p className="text-sm text-gray-500">{p.type}</p>
            </div>
            <button
              onClick={() => openAdd(p)}
              className="mt-4 self-end bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 flex items-center"
            >
              <FiPlus className="mr-1" /> Add
            </button>
          </div>
        ))}
        {plants.length === 0 && (
          <p className="col-span-full text-center text-gray-600">
            No new plants to add.
          </p>
        )}
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4"
        >
          <div
            // added max-h and overflow-y here
            className="bg-white rounded-lg w-full max-w-lg p-6 relative
                       max-h-[90vh] overflow-y-auto shadow-xl"
          >
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-800"
            >
              <FiX size={20} />
            </button>
            <h2 className="text-2xl font-semibold mb-4">
              Add “{selected.name}”
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* General Fields */}
              <input
                name="characteristics"
                value={form.characteristics}
                onChange={handleChange}
                placeholder="Characteristics"
                className="w-full p-2 border rounded"
                required
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  name="preferredSoil"
                  value={form.preferredSoil}
                  onChange={handleChange}
                  placeholder="Preferred Soil"
                  className="p-2 border rounded"
                  required
                />
                <input
                  name="pruning"
                  type="number"
                  value={form.pruning}
                  onChange={handleChange}
                  placeholder="Pruning interval (days)"
                  className="p-2 border rounded"
                  required
                />
              </div>

              {/* Care Instructions */}
              <div className="space-y-4">
                <h3 className="font-semibold">Care Instructions</h3>
                {form.careInstructions.map((ci, idx) => (
                  <div key={idx} className="border p-3 rounded relative">
                    {form.careInstructions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeStage(idx)}
                        className="absolute top-2 right-2 text-red-600 hover:text-red-800"
                      >
                        <FiTrash2 />
                      </button>
                    )}
                    <div className="grid grid-cols-2 gap-4 mb-2">
                      <label className="flex flex-col">
                        <span className="text-sm">Growth Stage</span>
                        <select
                          value={ci.growthStage}
                          onChange={e => handleInstructionChange(idx, 'growthStage', e.target.value)}
                          className="mt-1 p-2 border rounded"
                        >
                          {GROWTH_STAGES.map(gs => (
                            <option key={gs} value={gs}>{gs}</option>
                          ))}
                        </select>
                      </label>
                      <label className="flex flex-col">
                        <span className="text-sm">Watering Schedule</span>
                        <input
                          type="text"
                          value={ci.wateringSchedule}
                          onChange={e => handleInstructionChange(idx, 'wateringSchedule', e.target.value)}
                          className="mt-1 p-2 border rounded"
                          required
                        />
                      </label>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <label className="flex flex-col">
                        <span className="text-sm">Fertilization Plan</span>
                        <input
                          type="text"
                          value={ci.fertilizationPlan}
                          onChange={e => handleInstructionChange(idx, 'fertilizationPlan', e.target.value)}
                          className="mt-1 p-2 border rounded"
                          required
                        />
                      </label>
                      <label className="flex flex-col">
                        <span className="text-sm">Pest Control</span>
                        <input
                          type="text"
                          value={ci.pestControl}
                          onChange={e => handleInstructionChange(idx, 'pestControl', e.target.value)}
                          className="mt-1 p-2 border rounded"
                          required
                        />
                      </label>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addStage}
                  className="flex items-center text-green-600 hover:underline"
                >
                  <FiPlus className="mr-1" /> Add another stage
                </button>
              </div>

              {/* Actions */}
              <div className="flex justify-end mt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mr-2 px-4 py-2 rounded border"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Save to Database
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
