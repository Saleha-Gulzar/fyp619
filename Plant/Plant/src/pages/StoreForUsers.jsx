import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function StorePageForUsers() {
  const [stores, setStores] = useState([])

  const fetchStores = async () => {
    try {
      const res = await axios.get('http://localhost:8080/stores/getStores')
      setStores(res.data.stores)
    } catch (err) {
      console.error('Failed to fetch stores:', err)
    }
  }

  useEffect(() => {
    fetchStores()
  }, [])

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Partner Stores</h1>

      <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="min-w-full text-gray-700 table-auto">
  <thead className="bg-gray-100">
    <tr>
      <th className="px-6 py-3 text-left">Name</th>
      <th className="px-6 py-3 text-left">Location</th>
      <th className="px-6 py-3 text-left">Contact</th>
      <th className="px-6 py-3 text-left">Products</th>
    </tr>
  </thead>
  <tbody>
    {stores.length === 0 ? (
      <tr>
        <td colSpan="4" className="p-4 text-center text-gray-500">
          No partner stores available.
        </td>
      </tr>
    ) : (
      stores.map(store => (
        <tr
          key={store._id}
          className="border-t hover:bg-gray-50 transition-colors"
        >
          <td className="px-6 py-3 text-left whitespace-nowrap">{store.name}</td>
          <td className="px-6 py-3 text-left whitespace-nowrap">{store.location}</td>
          <td className="px-6 py-3 text-left whitespace-nowrap">{store.contact}</td>
          <td className="px-6 py-3 text-left whitespace-nowrap">{store.products.join(', ')}</td>
        </tr>
      ))
    )}
  </tbody>
</table>

      </div>
    </div>
  )
}
