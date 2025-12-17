// src/pages/ManageGroupPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiTrash2, FiX } from 'react-icons/fi';

export default function ManageGroupPage() {
  const [groups, setGroups]             = useState([]);
  const [locations, setLocations]       = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [confirmId, setConfirmId]       = useState(null);
  const [form, setForm]                 = useState({
    name: '', link: '', location: '', type: '', description: ''
  });

  // load on mount
  useEffect(() => {
    fetchCommon();
    fetchLocations();
  }, []);

  const fetchCommon = async () => {
    const res = await axios.get('http://localhost:8080/groups/common');
    setGroups(res.data.groups ?? res.data);
  };

  const fetchLocations = async () => {
    const res = await axios.get('http://localhost:8080/groups/getLocations');
    setLocations(res.data.locations);
  };

  const fetchByLocation = async loc => {
    const res = await axios.get(
      `http://localhost:8080/groups/location/${encodeURIComponent(loc)}`
    );
    setGroups(res.data.groups ?? res.data);
  };

  // ---------- Add Group Handlers ----------
  const openAdd = () => {
    setForm({ name: '', link: '', location: '', type: '', description: '' });
    setShowAddModal(true);
  };

  const submitAdd = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      await axios.post(
        `http://localhost:8080/groups/addGroup/${user.id}`,
        form
      );
      setShowAddModal(false);
      fetchCommon();
      fetchLocations();
    } catch (err) {
      console.error('Add group failed', err);
    }
  };

  // ---------- Delete Handlers ----------
  const askDelete = id => {
    setConfirmId(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:8080/groups/${confirmId}`);
      setShowDeleteModal(false);
      fetchCommon();
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={openAdd}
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
              key={g._id}
              className="relative border p-4 rounded-lg shadow hover:shadow-lg bg-white"
            >
              <h3 className="text-lg font-semibold">{g.name}</h3>
              {g.location && <p className="text-sm text-gray-500">{g.location}</p>}
              {g.link && (
                <a
                  href={g.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-500 text-sm underline"
                >
                  Visit
                </a>
              )}
              {/* Delete Button */}
              <button
                onClick={() => askDelete(g._id)}
                className="absolute top-2 right-2 text-red-600 hover:text-red-800"
                title="Delete group"
              >
                <FiTrash2 size={18} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-gray-500">No groups exist.</p>
      )}

      {/* Add Group Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md space-y-4">
            <button
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-800"
            >
              <FiX size={20} />
            </button>
            <h2 className="text-2xl font-bold">Add New Group</h2>

            <input
              type="text"
              placeholder="Group Name"
              className="w-full p-2 border rounded"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            />
            <input
              type="url"
              placeholder="Facebook/WhatsApp Link"
              className="w-full p-2 border rounded"
              value={form.link}
              onChange={e => setForm(f => ({ ...f, link: e.target.value }))}
            />
            <input
              type="text"
              placeholder="Location"
              className="w-full p-2 border rounded"
              value={form.location}
              onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
            />
            <input
              type="text"
              placeholder="Description"
              className="w-full p-2 border rounded"
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
            />
            <select
              className="w-full p-2 border rounded"
              value={form.type}
              onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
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
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded border"
              >
                Cancel
              </button>
              <button
                onClick={submitAdd}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl w-full max-w-sm space-y-4">
            <h2 className="text-xl font-bold">Confirm Delete</h2>
            <p>Are you sure you want to delete this group?</p>
            <div className="flex justify-end gap-2 pt-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded border"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
