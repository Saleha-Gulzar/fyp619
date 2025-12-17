import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiEdit, FiTrash2, FiPlus, FiX } from 'react-icons/fi';

export default function AdminResourcesPage() {
  const [resources, setResources] = useState([]);
  const [form, setForm] = useState({ type: 'article', title: '', description: '', url: '' });
  const [editingId, setEditingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Fetch all resources
  const fetchResources = async () => {
    try {
      const res = await axios.get('http://localhost:8080/resources/getResources');
      setResources(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  // Form field handler
  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  // Open add/edit modal
  const openModal = (resource = null) => {
    if (resource) {
      setForm({
        type: resource.type,
        title: resource.title,
        description: resource.description || '',
        url: resource.url
      });
      setEditingId(resource._id);
    } else {
      setForm({ type: 'article', title: '', description: '', url: '' });
      setEditingId(null);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  // Submit add or update
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:8080/resources/${editingId}`, form);
      } else {
        await axios.post('http://localhost:8080/resources/addResource', form);
      }
      fetchResources();
      closeModal();
    } catch (err) {
      console.error(err);
    }
  };

  // Open delete confirmation modal
  const openDeleteModal = id => {
    setDeleteTarget(id);
    setIsDeleteModalOpen(true);
  };
  const closeDeleteModal = () => {
    setDeleteTarget(null);
    setIsDeleteModalOpen(false);
  };

  // Confirm delete
  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:8080/resources/${deleteTarget}`);
      fetchResources();
    } catch (err) {
      console.error(err);
    } finally {
      closeDeleteModal();
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Resources Management</h1>
        <button
          onClick={() => openModal()}
          className="p-2 bg-green-600 text-white rounded flex items-center hover:bg-green-700"
        >
          <FiPlus className="mr-1" /> Add Resource
        </button>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-md p-6 relative">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-800"
            >
              <FiX size={20} />
            </button>
            <h2 className="text-xl font-semibold mb-4">
              {editingId ? 'Edit Resource' : 'Add Resource'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              >
                <option value="article">Article</option>
                <option value="video">Video</option>
                <option value="guide">Guide</option>
              </select>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Title"
                className="w-full p-2 border rounded"
                required
              />
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Description"
                className="w-full p-2 border rounded"
              />
              <input
                name="url"
                value={form.url}
                onChange={handleChange}
                placeholder="URL"
                className="w-full p-2 border rounded"
                required
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  className="mr-2 px-4 py-2 rounded border"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  {editingId ? 'Save' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full max-w-sm p-6">
            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
            <p className="mb-6">Are you sure you want to delete this resource?</p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 border rounded"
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

      {/* Resources Table */}
      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="min-w-full text-left text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2">Type</th>
              <th className="px-4 py-2">Title</th>
              <th className="px-4 py-2">Description</th>
              <th className="px-4 py-2">URL</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {resources.map(res => (
              <tr key={res._id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2 capitalize">{res.type}</td>
                <td className="px-4 py-2">{res.title}</td>
                <td className="px-4 py-2">{res.description}</td>
                <td className="px-4 py-2">
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    Link
                  </a>
                </td>
                <td className="px-4 py-2 space-x-2">
                  <button
                    onClick={() => openModal(res)}
                    className="text-green-600 hover:text-green-800"
                  >
                    <FiEdit />
                  </button>
                  <button
                    onClick={() => openDeleteModal(res._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
