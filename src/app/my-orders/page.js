"use client";

import { useEffect, useState } from "react";
import React from "react";
import LoadingScreen from "../components/LoadingScreen";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch("/api/get_user_orders/", {
          method: "GET",
          credentials: "include",
        });
        if (!response.ok) throw new Error("Failed to fetch orders");
        let data = await response.json();
        data = data.orders || [];
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleDeleteOrder = async (orderId) => {
    setOrderToDelete(orderId);
    setShowDeleteModal(true);
  };

  const confirmDeleteOrder = async () => {
    if (!orderToDelete) return;
    try {
      const response = await fetch("/api/delete_order", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: orderToDelete, isAdmin: false }),
      });
      const result = await response.json();
      if (result.status === "success") {
        setOrders((prev) => prev.filter((order) => order.id !== orderToDelete));
      } else {
        alert(result.message || "Failed to delete order");
      }
    } catch (err) {
      alert("Failed to delete order");
    }
    setShowDeleteModal(false);
    setOrderToDelete(null);
  };

  const cancelDeleteOrder = () => {
    setShowDeleteModal(false);
    setOrderToDelete(null);
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.id.toString().includes(search) ||
      order.service_type.toLowerCase().includes(search.toLowerCase()) ||
      (order.service_description &&
        order.service_description.toLowerCase().includes(search.toLowerCase()))
  );

  if (loading) return <LoadingScreen />;
  if (error) return <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-red-500">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 pb-12 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-20 pointer-events-none"></div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <h1 className="mb-8 text-3xl font-bold text-white">My Orders</h1>

        <div className="mb-8 relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-zinc-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search orders..."
            className="w-full rounded-xl border border-white/10 bg-zinc-900/50 pl-10 pr-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all backdrop-blur-sm"
          />
        </div>

        {orders.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-12 text-center backdrop-blur-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-zinc-800 text-zinc-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No orders found</h3>
            <p className="text-zinc-400">You haven't requested any services yet.</p>
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-zinc-900/50 backdrop-blur-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-zinc-900 text-zinc-400 text-sm uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Order ID</th>
                    <th className="px-6 py-4 font-semibold">Service</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold">Verification</th>
                    <th className="px-6 py-4 font-semibold">Date</th>
                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-zinc-400">
                        No orders match your search.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-medium text-white">#{order.id}</td>
                        <td className="px-6 py-4 text-cyan-400 font-medium">{order.service_type}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            order.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' :
                            order.status === 'Done' ? 'bg-blue-500/10 text-blue-400' :
                            order.status === 'Rejected' ? 'bg-red-500/10 text-red-400' :
                            'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            order.otp === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-400' :
                            'bg-yellow-500/10 text-yellow-400'
                          }`}>
                            {order.otp === 'Confirmed' ? 'Confirmed' : 'Not Confirmed'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-zinc-400">
                          {order.created_at ? new Date(order.created_at).toLocaleDateString() : "-"}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleDeleteOrder(order.id)}
                            className="text-sm font-medium text-red-400 hover:text-red-300 transition-colors"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-900 p-6 text-center shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Delete Order</h3>
            <p className="text-zinc-400 mb-6">Are you sure you want to delete this order? This action cannot be undone.</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={cancelDeleteOrder}
                className="rounded-lg border border-white/10 bg-white/5 py-2 text-sm font-medium text-white hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteOrder}
                className="rounded-lg bg-red-500 py-2 text-sm font-medium text-white hover:bg-red-400"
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
