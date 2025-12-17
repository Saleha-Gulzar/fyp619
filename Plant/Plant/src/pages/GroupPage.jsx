import React, { useState, useEffect } from 'react';
import axios from 'axios';

const GroupPage = () => {
  const [groups, setGroups]       = useState([]);
  const [locations, setLocations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm]           = useState({
    name: '',
    link: '',
    location: '',
    type: ''
  });

  // Load the 3 common groups + all locations on mount
  useEffect(() => {
    fetchCommon();
    fetchLocations();
  }, []);

  const fetchCommon = async () => {
    try {
      const res = await axios.get('http://localhost:8080/groups/common');
      setGroups(res.data.groups ?? res.data);
    } catch (err) {
      console.error(err);
      setGroups([]);
    }
  };

  const fetchLocations = async () => {
    try {
      const res = await axios.get('http://localhost:8080/groups/getLocations');
      setLocations(res.data.locations ?? []);
    } catch (err) {
      console.error(err);
      setLocations([]);
    }
  };

  const fetchByLocation = async loc => {
    try {
      const res = await axios.get(
        `http://localhost:8080/groups/location/${encodeURIComponent(loc)}`
      );
      setGroups(res.data.groups ?? res.data);
    } catch (err) {
      console.error(err);
      setGroups([]);
    }
  };

  const handleSubmit = async () => {
    try {
      // grab userId from localStorage and include in payload
      const user = JSON.parse(localStorage.getItem('user'));
      console.log(form);
      
      await axios.post(`http://localhost:8080/groups/addGroup/${user.id}`,form);
      setShowModal(false);
      // refresh both the common groups and location list
      await Promise.all([fetchCommon(), fetchLocations()]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          Add Group
        </button>

        <button
          onClick={fetchCommon}
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
        >
          Common Groups
        </button>

        <select
          onChange={e => fetchByLocation(e.target.value)}
          defaultValue=""
          className="border px-3 py-2 rounded-lg"
        >
          <option value="" disabled>
            Filter by Location…
          </option>
          {locations.map(loc => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      {/* Group List */}
      {groups.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2">
          {groups.map(g => (
            <li
              key={g._id || g.name}
              className="border p-4 rounded-lg shadow hover:shadow-lg transition bg-white"
            >
              <h3 className="text-lg font-semibold">{g.name}</h3>
              {g.category && <p className="text-sm text-indigo-600 mb-1">Category: {g.category}</p>}
              {g.location && (
                <p className="text-sm text-gray-500 mb-2">{g.location}</p>
              )}
              {g.description && (
                <p className="text-sm text-gray-500 mb-2">{g.description}</p>
              )}
              {g.link && (
                <a
                  href={g.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-500 text-sm underline"
                >
                  Visit Group
                </a>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-500">No groups exist.</p>
      )}

      {/* Add Group Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md space-y-4">
            <h2 className="text-2xl font-bold">Add New Group</h2>

            <input
              type="text"
              placeholder="Group Name"
              className="w-full p-2 border rounded"
              value={form.name}
              onChange={e =>
                setForm(f => ({ ...f, name: e.target.value }))
              }
            />

            <input
              type="url"
              placeholder="Facebook/WhatsApp Link"
              className="w-full p-2 border rounded"
              value={form.link}
              onChange={e =>
                setForm(f => ({ ...f, link: e.target.value }))
              }
            />

            <input
              type="text"
              placeholder="Location"
              className="w-full p-2 border rounded"
              value={form.location}
              onChange={e =>
                setForm(f => ({ ...f, location: e.target.value }))
              }
            />
            
            <input
              type="text"
              placeholder="Description"
              className="w-full p-2 border rounded"
              value={form.description}
              onChange={e =>
                setForm(f => ({ ...f, description: e.target.value }))
              }
            />

            {/* New Category Select */}
            <select
              className="w-full p-2 border rounded"
              value={form.type}
              onChange={e =>
                setForm(f => ({ ...f, type: e.target.value }))
              }
            >
              <option value="" disabled>
                Select Category…
              </option>
              <option value="Flowers">Flowers</option>
              <option value="Vegetable">Vegetable</option>
              <option value="Fruits">Fruits</option>
            </select>

            <div className="flex justify-end gap-2 pt-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded border"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupPage;
