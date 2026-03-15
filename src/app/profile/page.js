"use client";

import { useEffect, useState, useRef } from "react";
import { validateProfileUpdateForm } from "../../lib/formSanitizer";
import LoadingScreen from "../components/LoadingScreen";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    company_name: "",
    currentPassword: "",
    password: "",
    confirmPassword: "",
  });
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [updateError, setUpdateError] = useState(null);
  const [updatedFieldsMessage, setUpdatedFieldsMessage] = useState("");
  const [wrongPasswordPopup, setWrongPasswordPopup] = useState(false);
  const [samePasswordPopup, setSamePasswordPopup] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch("/api/get_current_user/", {
          method: "GET",
          credentials: "include",
        });
        if (!response.ok) throw new Error("Failed to fetch user data");
        const data = await response.json();
        const userdata = data.user;
        setUser(userdata);
        setFormData({
          name: userdata.name,
          phone: userdata.phone,
          company_name: userdata.company_name,
          currentPassword: "",
          password: "",
          confirmPassword: "",
        });
        
        const adminRes = await fetch("/api/get_admins/", {
          credentials: "include",
        });
        if (adminRes.ok) {
          let admins = await adminRes.json();
          if (Array.isArray(admins)) {
            if (admins.some((a) => a.email === userdata.email)) setIsAdmin(true);
          } else if (admins && Array.isArray(admins.admins)) {
            if (admins.admins.some((a) => a.email === userdata.email)) setIsAdmin(true);
          }
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validation = validateProfileUpdateForm(formData);

    if (!validation.isValid) {
      const firstError = Object.values(validation.errors)[0];
      setUpdateError(firstError);
      return;
    }

    const sanitizedData = validation.sanitized;
    try {
      const response = await fetch("/api/update_user_info/", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(sanitizedData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Unknown Error");
      }
      
      const result = await response.json();
      if (result.status === "success") {
        const updatedFields = [];
        if (formData.name !== user.name) updatedFields.push("Name");
        if (formData.phone !== user.phone) updatedFields.push("Phone Number");
        if (formData.company_name !== user.company_name) updatedFields.push("Company Name");
        if (formData.password) updatedFields.push("Password");
        
        let message = result.message;
        if (updatedFields.length > 0) {
          message = `Updated: ${updatedFields.join(", ")}`;
        }
        setUpdatedFieldsMessage(message);
        setUpdateSuccess(true);
        setUpdateError(null);
        
        const userResponse = await fetch("/api/get_current_user/", {
          method: "GET",
          credentials: "include",
        });
        if (userResponse.ok) {
          const data = await userResponse.json();
          const userdata = data.user;
          setUser(userdata);
          setFormData({
            name: userdata.name || "",
            phone: userdata.phone || "",
            company_name: userdata.company_name || "",
            currentPassword: "",
            password: "",
            confirmPassword: "",
          });
        }
      } else if (result.status === "error" && result.message && result.message.toLowerCase().includes("wrong password")) {
        setWrongPasswordPopup(true);
        setUpdateError(null);
      } else {
        setUpdateError(result.message);
      }
    } catch (err) {
      setUpdateError(err.message);
    }
  };

  if (loading) return <LoadingScreen />;
  if (error) return <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-red-500">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 pb-12 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-20 pointer-events-none"></div>

      <div className="relative z-10 mx-auto max-w-2xl">
        <h1 className="mb-8 text-3xl font-bold text-white text-center">Manage Profile</h1>

        {updateSuccess && updatedFieldsMessage && (
          <PopupNotification
            message={updatedFieldsMessage}
            onClose={() => {
              setUpdateSuccess(false);
              setUpdatedFieldsMessage("");
            }}
          />
        )}
        {wrongPasswordPopup && (
          <PopupNotification
            message={"Wrong password"}
            onClose={() => setWrongPasswordPopup(false)}
            error
          />
        )}
        {samePasswordPopup && (
          <PopupNotification
            message={"New password cannot be the same as old password."}
            onClose={() => setSamePasswordPopup(false)}
            error
          />
        )}

        <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-8 backdrop-blur-sm shadow-2xl">
          {updateError && (
            <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-center text-sm text-red-400">
              {updateError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
              />
            </div>

            {!isAdmin && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-300">Company Name</label>
                  <input
                    type="text"
                    name="company_name"
                    value={formData.company_name}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-300">Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>
              </>
            )}

            <div className="pt-4 border-t border-white/10">
              <h3 className="mb-4 text-lg font-semibold text-white">Change Password</h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-300">Current Password (Required)</label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                  />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">New Password</label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-zinc-300">Confirm New Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-zinc-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            {formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword && (
              <div className="text-sm text-red-400 text-center">Passwords do not match</div>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-cyan-500 py-3 font-bold text-zinc-950 transition-all hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25"
            >
              Update Profile
            </button>
          </form>

          {isAdmin && (
            <button
              onClick={() => (window.location.href = "/blank_admin")}
              className="mt-6 w-full rounded-lg border border-white/10 bg-white/5 py-3 font-medium text-white transition-all hover:bg-white/10"
            >
              Return to Admin Dashboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function PopupNotification({ message, onClose, error }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className={`relative w-full max-w-sm rounded-2xl border p-6 text-center shadow-2xl animate-in fade-in zoom-in duration-300 ${error ? 'border-red-500/20 bg-zinc-900' : 'border-cyan-500/20 bg-zinc-900'}`}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-500 hover:text-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        
        <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full ${error ? 'bg-red-500/10 text-red-500' : 'bg-cyan-500/10 text-cyan-500'}`}>
          {error ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          )}
        </div>
        
        <h3 className={`text-lg font-bold ${error ? 'text-red-500' : 'text-cyan-500'}`}>
          {error ? "Error" : "Success"}
        </h3>
        <p className="mt-2 text-zinc-400">{message}</p>
      </div>
    </div>
  );
}
