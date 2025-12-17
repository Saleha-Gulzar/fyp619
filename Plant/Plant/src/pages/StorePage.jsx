import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiEdit, FiTrash2, FiPlus, FiX } from 'react-icons/fi';

export default function StoresPage() {
  const [stores, setStores] = useState([]);
  const [form, setForm] = useState({ name: '', location: '',contact: '', products: '' });
  const [editingId, setEditingId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchStores = async () => {
    try {
      const res = await axios.get('http://localhost:8080/stores/getStores');
      setStores(res.data.stores);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchStores(); }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const openModal = () => {
    setForm({ name: '', location: '', products: '' });
    setEditingId(null);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const openDeleteModal = id => {
    setDeleteTarget(id);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setDeleteTarget(null);
    setIsDeleteModalOpen(false);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const payload = {
      name: form.name,
      location: form.location,
      contact: form.contact,
      products: form.products.split(',').map(p => p.trim()),
    };
    try {
      if (editingId) {
        await axios.put(`http://localhost:8080/stores/${editingId}`, payload);
      } else {
        await axios.post('http://localhost:8080/stores/addStore', payload);
      }
      fetchStores();
      closeModal();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = store => {
    setForm({
      name: store.name,
      location: store.location,
      contact: store.contact,
      products: store.products.join(', '),
    });
    setEditingId(store._id);
    setIsModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:8080/stores/${deleteTarget}`);
      fetchStores();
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
        <h1 className="text-2xl font-bold">Partner Stores</h1>
        <button
          onClick={openModal}
          className="p-2 bg-green-600 text-white rounded flex items-center hover:bg-green-700"
        >
          <FiPlus className="mr-1" /> Add Store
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
              {editingId ? 'Edit Store' : 'Add Store'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Store Name"
                className="w-full p-2 border rounded"
                required
              />
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Location"
                className="w-full p-2 border rounded"
                required
              />
              <input
                name="contact"
                value={form.contact}
                onChange={handleChange}
                placeholder="Contact"
                className="w-full p-2 border rounded"
                required
              />
              <input
                name="products"
                value={form.products}
                onChange={handleChange}
                placeholder="Products (comma separated)"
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
            <p className="mb-6">Are you sure you want to delete this store?</p>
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

      {/* Stores Table */}
      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="min-w-full text-left text-gray-700">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Location</th>
              <th className="px-4 py-2">Contact</th>
              <th className="px-4 py-2">Products</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {stores.map(store => (
              <tr key={store._id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">{store.name}</td>
                <td className="px-4 py-2">{store.location}</td>
                <td className="px-4 py-2">{store.contact}</td>
                <td className="px-4 py-2">{store.products.join(', ')}</td>
                <td className="px-4 py-2 space-x-2">
                  <button
                    onClick={() => handleEdit(store)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <FiEdit />
                  </button>
                  <button
                    onClick={() => openDeleteModal(store._id)}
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
