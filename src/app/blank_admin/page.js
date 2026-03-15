"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import LoadingScreen from "../components/LoadingScreen";
import { validateAdminForm, sanitizeFormData } from "../../lib/formSanitizer";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("services");
  const [serviceRequests, setServiceRequests] = useState([]);
  const [services, setServices] = useState([]);
  const [users, setUsers] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  
  // Modal states
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [popup, setPopup] = useState({ show: false, message: "", success: true });
  
  const [newService, setNewService] = useState({
    title: "",
    description: "",
    features: [{ name: "", description: "" }],
    category: "",
    icon: "box1",
  });

  const [newAdmin, setNewAdmin] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [statusUpdating, setStatusUpdating] = useState(false);
  const [statusDropdown, setStatusDropdown] = useState({ open: false, requestId: null });

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [servicesRes, requestsRes, usersRes, adminsRes] = await Promise.all([
          fetch("/api/get_services"),
          fetch("/api/get_all_orders"),
          fetch("/api/get_all_users"),
          fetch("/api/get_admins"),
        ]);

        const servicesData = await servicesRes.json();
        const requestsData = await requestsRes.json();
        const usersData = await usersRes.json();
        const adminsData = await adminsRes.json();

        setServices(Array.isArray(servicesData) ? servicesData.map(s => ({...s, features: JSON.parse(s.features || "[]")})) : []);
        setServiceRequests(Array.isArray(requestsData) ? requestsData : []);
        setUsers(Array.isArray(usersData) ? usersData : []);
        setAdmins(Array.isArray(adminsData) ? adminsData : []);
      } catch (err) {
        setError("Failed to load dashboard data");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleStatusChange = async (requestId, newStatus) => {
    setStatusUpdating(true);
    try {
      const response = await fetch("/api/update_order_status/", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: requestId, status: newStatus }),
      });
      const result = await response.json();
      if (result.status === "success") {
        setPopup({ show: true, message: "Status updated", success: true });
        setServiceRequests(prev => prev.map(r => r.id === requestId ? {...r, status: newStatus} : r));
      }
    } catch (err) {
      setPopup({ show: true, message: "Update failed", success: false });
    } finally {
      setStatusUpdating(false);
      setStatusDropdown({ open: false, requestId: null });
    }
  };

  const handleDeleteService = async (id) => {
    if (!confirm("Are you sure?")) return;
    try {
      const res = await fetch("/api/delete_services", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        setServices(prev => prev.filter(s => s.id !== id));
        setPopup({ show: true, message: "Service deleted", success: true });
      }
    } catch (err) {
      setPopup({ show: true, message: "Delete failed", success: false });
    }
  };

  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    const url = editingService ? "/api/update_services" : "/api/add_service";
    const method = editingService ? "PUT" : "POST";
    
    const formData = new FormData();
    formData.append("title", newService.title);
    formData.append("description", newService.description);
    formData.append("category", newService.category);
    formData.append("icon", newService.icon);
    formData.append("features", JSON.stringify(newService.features));
    if (editingService) formData.append("id", editingService.id);
    if (newService.imageFile) formData.append("image", newService.imageFile);

    try {
      const res = await fetch(url, { method, body: formData });
      if (res.ok) {
        setShowServiceModal(false);
        setPopup({ show: true, message: `Service ${editingService ? 'updated' : 'added'}`, success: true });
        // Refresh services
        const refresh = await fetch("/api/get_services");
        const data = await refresh.json();
        setServices(data.map(s => ({...s, features: JSON.parse(s.features || "[]")})));
      }
    } catch (err) {
      alert("Error saving service");
    }
  };

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    const validation = validateAdminForm(newAdmin);
    if (!validation.isValid) {
      alert(Object.values(validation.errors)[0]);
      return;
    }

    try {
      const res = await fetch("/api/add_admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.sanitized),
      });
      if (res.ok) {
        setShowAdminModal(false);
        setPopup({ show: true, message: "Admin added", success: true });
        const refresh = await fetch("/api/get_admins");
        setAdmins(await refresh.json());
      }
    } catch (err) {
      alert("Error adding admin");
    }
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-900 border-r border-white/5 flex flex-col sticky top-0 h-screen">
        <div className="p-6">
          <Link href="/" className="text-xl font-bold flex items-center gap-2">
            <span className="text-cyan-400">Strategy</span>Admin
          </Link>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-2">
          {[
            { id: "services", label: "Services", icon: "M21 13V6a2 2 0 00-2-2H5a2 2 0 00-2 2v7m18 0v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5m18 0h-3m-15 0h3m3 0h6" },
            { id: "orders", label: "Orders", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
            { id: "users", label: "Customers", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197" },
            { id: "admins", label: "Admins", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === tab.id 
                ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_15px_rgba(34,211,238,0.1)]" 
                : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
              </svg>
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={() => window.location.href = "/"}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400 transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 overflow-auto">
        <header className="h-20 bg-zinc-900/50 backdrop-blur-md border-bottom border-white/5 flex items-center justify-between px-8 sticky top-0 z-20">
          <h2 className="text-2xl font-bold text-white capitalize">{activeTab}</h2>
          
          <div className="flex items-center gap-4">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-zinc-950 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-cyan-500/50 transition-all w-64"
              />
              <svg className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-cyan-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            
            {activeTab === 'services' && (
              <button 
                onClick={() => { setEditingService(null); setNewService({title:"", description:"", features:[{name:"", description:""}], category:"", icon:"box1"}); setShowServiceModal(true); }}
                className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold px-4 py-2 rounded-full text-sm transition-all"
              >
                Add Service
              </button>
            )}
            {activeTab === 'admins' && (
              <button 
                onClick={() => setShowAdminModal(true)}
                className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold px-4 py-2 rounded-full text-sm transition-all"
              >
                Add Admin
              </button>
            )}
          </div>
        </header>

        <div className="p-8">
          {/* Services Table */}
          {activeTab === 'services' && (
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden backdrop-blur-sm">
              <table className="w-full text-left border-collapse">
                <thead className="bg-white/5 text-zinc-400 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Features</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {services.filter(s => s.title.toLowerCase().includes(searchTerm.toLowerCase())).map(service => (
                    <tr key={service.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center text-cyan-400">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                          </div>
                          <div>
                            <div className="font-bold text-white">{service.title}</div>
                            <div className="text-xs text-zinc-500 truncate max-w-xs">{service.description}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-zinc-400 text-sm">{service.category}</td>
                      <td className="px-6 py-4">
                        <span className="bg-white/5 rounded px-2 py-1 text-xs text-zinc-300">
                          {service.features.length} Features
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-3">
                        <button onClick={() => { setEditingService(service); setNewService(service); setShowServiceModal(true); }} className="text-cyan-400 hover:text-cyan-300 text-sm font-bold">Edit</button>
                        <button onClick={() => handleDeleteService(service.id)} className="text-rose-500 hover:text-rose-400 text-sm font-bold">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Orders Table */}
          {activeTab === 'orders' && (
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden backdrop-blur-sm">
              <table className="w-full text-left border-collapse">
                <thead className="bg-white/5 text-zinc-400 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Verification</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {serviceRequests.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.email.toLowerCase().includes(searchTerm.toLowerCase())).map(order => (
                    <tr key={order.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-white">{order.name}</div>
                        <div className="text-xs text-zinc-500">{order.email}</div>
                      </td>
                      <td className="px-6 py-4 text-zinc-300 text-sm">{order.service_type}</td>
                      <td className="px-6 py-4 relative">
                        <button 
                          disabled={statusUpdating}
                          onClick={() => setStatusDropdown({ open: !statusDropdown.open, requestId: order.id })}
                          className={`px-3 py-1 rounded-full text-xs font-bold transition-all border ${
                            order.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                            order.status === 'Done' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                            order.status === 'Rejected' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                            'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                          }`}
                        >
                          {order.status || "Pending"}
                        </button>
                        
                        {statusDropdown.open && statusDropdown.requestId === order.id && (
                          <div className="absolute top-full left-6 mt-2 w-32 bg-zinc-800 border border-white/10 rounded-lg shadow-2xl z-30 py-1">
                            {["Active", "Done", "Rejected", "Pending"].map(s => (
                              <button key={s} onClick={() => handleStatusChange(order.id, s)} className="w-full text-left px-4 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white">{s}</button>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-medium ${order.otp === 'Confirmed' ? 'text-emerald-400' : 'text-yellow-500'}`}>
                          {order.otp === 'Confirmed' ? '✓ Verified' : 'Unverified'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => handleDeleteOrder(order.id)} className="text-rose-500 hover:text-rose-400 text-sm font-bold">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Customers Table */}
          {activeTab === 'users' && (
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden backdrop-blur-sm">
              <table className="w-full text-left border-collapse">
                <thead className="bg-white/5 text-zinc-400 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Company</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4 text-right">Phone</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase())).map(user => (
                    <tr key={user.id} className="hover:bg-white/5 transition-colors text-sm">
                      <td className="px-6 py-4 font-bold text-white">{user.name}</td>
                      <td className="px-6 py-4 text-zinc-400">{user.company_name}</td>
                      <td className="px-6 py-4 text-cyan-400">{user.email}</td>
                      <td className="px-6 py-4 text-right text-zinc-500">{user.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Admins Table */}
          {activeTab === 'admins' && (
            <div className="rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden backdrop-blur-sm">
              <table className="w-full text-left border-collapse">
                <thead className="bg-white/5 text-zinc-400 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4 text-right">Created At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {admins.filter(a => a.name.toLowerCase().includes(searchTerm.toLowerCase())).map(admin => (
                    <tr key={admin.id} className="hover:bg-white/5 transition-colors text-sm">
                      <td className="px-6 py-4 font-bold text-white">{admin.name}</td>
                      <td className="px-6 py-4 text-cyan-400">{admin.email}</td>
                      <td className="px-6 py-4 text-right text-zinc-500">{new Date(admin.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Service Modal */}
      {showServiceModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl bg-zinc-900 border border-white/10 rounded-3xl shadow-2xl p-8 max-h-[90vh] overflow-auto">
            <h3 className="text-2xl font-bold text-white mb-6">{editingService ? 'Edit Service' : 'Add New Service'}</h3>
            <form onSubmit={handleServiceSubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Title</label>
                  <input value={newService.title} onChange={e => setNewService({...newService, title: e.target.value})} className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Category</label>
                  <input value={newService.category} onChange={e => setNewService({...newService, category: e.target.value})} className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Description</label>
                <textarea value={newService.description} onChange={e => setNewService({...newService, description: e.target.value})} className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 outline-none h-24" required />
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-zinc-400">Features</label>
                  <button type="button" onClick={() => setNewService({...newService, features: [...newService.features, {name:"", description:""}]})} className="text-cyan-400 text-sm font-bold">+ Add Feature</button>
                </div>
                {newService.features.map((f, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="flex-1 space-y-2">
                      <input placeholder="Feature name" value={f.name} onChange={e => { const updated = [...newService.features]; updated[i].name = e.target.value; setNewService({...newService, features: updated}); }} className="w-full bg-zinc-950 border border-white/5 rounded-lg px-3 py-2 text-sm text-white outline-none" />
                      <input placeholder="Feature description" value={f.description} onChange={e => { const updated = [...newService.features]; updated[i].description = e.target.value; setNewService({...newService, features: updated}); }} className="w-full bg-zinc-950 border border-white/5 rounded-lg px-3 py-2 text-sm text-white outline-none" />
                    </div>
                    <button type="button" onClick={() => setNewService({...newService, features: newService.features.filter((_, idx) => idx !== i)})} className="text-rose-500 p-2 hover:bg-white/5 rounded-lg">×</button>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Image</label>
                <input type="file" accept="image/*" onChange={e => setNewService({...newService, imageFile: e.target.files[0]})} className="w-full text-sm text-zinc-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-500/10 file:text-cyan-400 hover:file:bg-cyan-500/20 cursor-pointer" />
              </div>

              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowServiceModal(false)} className="flex-1 px-6 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5">Cancel</button>
                <button type="submit" className="flex-1 px-6 py-3 rounded-xl bg-cyan-500 text-zinc-950 font-bold hover:bg-cyan-400">Save Service</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Admin Modal */}
      {showAdminModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-zinc-900 border border-white/10 rounded-3xl shadow-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Create New Admin</h3>
            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <input placeholder="Full Name" value={newAdmin.name} onChange={e => setNewAdmin({...newAdmin, name: e.target.value})} className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-500" required />
              <input placeholder="Email" type="email" value={newAdmin.email} onChange={e => setNewAdmin({...newAdmin, email: e.target.value})} className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-500" required />
              <input placeholder="Password" type="password" value={newAdmin.password} onChange={e => setNewAdmin({...newAdmin, password: e.target.value})} className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-500" required />
              <input placeholder="Confirm Password" type="password" value={newAdmin.confirmPassword} onChange={e => setNewAdmin({...newAdmin, confirmPassword: e.target.value})} className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-cyan-500" required />
              
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowAdminModal(false)} className="flex-1 px-6 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5">Cancel</button>
                <button type="submit" className="flex-1 px-6 py-3 rounded-xl bg-cyan-500 text-zinc-950 font-bold hover:bg-cyan-400">Add Admin</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Global Notifications */}
      {popup.show && (
        <div className="fixed bottom-8 right-8 z-[200] animate-in slide-in-from-right duration-300">
          <div className={`rounded-2xl border p-4 flex items-center gap-3 shadow-2xl backdrop-blur-xl ${popup.success ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${popup.success ? 'bg-emerald-500/20' : 'bg-rose-500/20'}`}>
              {popup.success ? '✓' : '!'}
            </div>
            <span className="font-bold pr-8">{popup.message}</span>
            <button onClick={() => setPopup({...popup, show: false})} className="opacity-50 hover:opacity-100 pr-2">×</button>
          </div>
        </div>
      )}
    </div>
  );
}
