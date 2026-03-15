"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export default function Navbar({ className = "" }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOrdersLoading, setIsOrdersLoading] = useState(false);
  const [error, setError] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [pendingOtpOrders, setPendingOtpOrders] = useState([]);
  const [hasPendingOtp, setHasPendingOtp] = useState(false);
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState(null);
  const [isFinalConfirmationOpen, setIsFinalConfirmationOpen] = useState(false);
  const [isDeleteConfirmationOpen, setIsDeleteConfirmationOpen] =
    useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setHasMounted(true);
    if (pathname.startsWith("/services")) {
      setScrolled(false);
      return;
    }
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch("/api/get_current_user/", {
          method: "GET",
          credentials: "include",
        });

        if (!response.ok) {
          let errorText = await response.text();
          throw new Error(
            `HTTP error! Status: ${response.status}, Message: ${errorText}`
          );
        }

        const userData = await response.json();
        if (userData.user) {
          setUser(userData.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const fetchUserOrders = async () => {
    if (!user) return;

    setIsOrdersLoading(true);
    try {
      const response = await fetch("/api/get_user_orders/", {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }

      let ordersData = await response.json();
      ordersData = ordersData.orders || [];
      if (ordersData.length !== 0) {
        setOrders(ordersData);
      }
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError(err.message);
    } finally {
      setIsOrdersLoading(false);
    }
  };

  const fetchPendingOtpOrders = async () => {
    if (!user) return;

    try {
      const response = await fetch("/api/get_pending_otp_orders/", {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch pending OTP orders");
      }

      const data = await response.json();
      if (data.status === "success") {
        setPendingOtpOrders(data.pendingOrders || []);
        setHasPendingOtp(data.hasPendingOrders);
      }
    } catch (err) {
      console.error("Error fetching pending OTP orders:", err);
    }
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleNavLinkClick = () => {
    setIsMenuOpen(false);
  };

  const handleDeleteAccount = async () => {
    try {
      const response = await fetch("/api/send_otp", {
        method: "POST",
        credentials: "include",
        body: JSON.stringify({
          purpose: "Delete Account",
        }),
      });
      if (!response.ok) {
        throw new Error("Failed to send OTP");
      }

      const data = await response.json();
      if (data.status === "success") {
        setIsOtpModalOpen(true);
        setSidebarOpen(false);
      } else {
        throw new Error(data.message || "Failed to send OTP");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleOtpSubmit = async () => {
    if (!otp) {
      setOtpError("Please enter the OTP.");
      return;
    }
    setIsOtpModalOpen(false);
    setIsFinalConfirmationOpen(true);
  };

  const handleFinalDelete = async () => {
    setIsFinalConfirmationOpen(false);

    try {
      const response = await fetch("/api/delete_account", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ otp, purpose: "Delete Account" }),
      });

      if (response.ok) {
        const data = await response.json();
        alert(data.message);
        handleLogout();
      } else {
        let errorData;
        try {
          errorData = await response.json();
        } catch (e) {
          errorData = {
            message: `Request failed with status: ${response.status}`,
          };
        }
        setOtpError(errorData.message || "An error occurred.");
        setIsOtpModalOpen(true);
      }
    } catch (err) {
      setOtpError("A network error occurred. Please try again.");
      setIsOtpModalOpen(true);
    }
  };

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/logout", {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      setUser(null);
      setOrders([]);
      setSidebarOpen(false);
      window.location.href = "/";
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (sidebarOpen && user) {
      fetchUserOrders();
      fetchPendingOtpOrders();
    }
  }, [sidebarOpen, user]);

  useEffect(() => {
    if (user) {
      fetchPendingOtpOrders();
    }
  }, [user]);

  const isSolidNavbarPage =
    pathname === "/" ||
    pathname.startsWith("/services") ||
    pathname.startsWith("/about") ||
    pathname.startsWith("/contact") ||
    pathname.startsWith("/request-service") ||
    pathname.startsWith("/profile") ||
    pathname.startsWith("/my-orders") ||
    pathname.startsWith("/register");

  const isHiddenPage = pathname.startsWith("/blank_admin") || pathname === "/login" || pathname === "/register" || pathname === "/forgot-password";

  const navbarClass = isSolidNavbarPage
    ? `${styles.navbar} ${styles.scrolled}`
    : hasMounted
      ? `${styles.navbar} ${scrolled ? styles.scrolled : ""}`
      : styles.navbar;

  const mergedNavbarClass = `${navbarClass} ${className}`.trim();

  if (!hasMounted || isHiddenPage) {
    return null;
  }

  return (
    <nav className={mergedNavbarClass}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <img
            src="/images/SS-logo-small-removebg-preview.png"
            alt="Strategy Solutions Logo"
            className={styles.logoImage}
          />
        </Link>

        <button
          className={`${styles.menuButton} ${isMenuOpen ? styles.active : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className={styles.menuIcon}></span>
        </button>

        {isMenuOpen && (
          <div className={styles.overlay} onClick={toggleMenu}></div>
        )}

        <div
          className={`${styles.navLinks} ${isMenuOpen ? styles.active : ""}`}
        >
          <Link
            href="/"
            className={styles.navLink}
            onClick={handleNavLinkClick}
          >
            Home
          </Link>
          <Link
            href="/services"
            className={styles.navLink}
            onClick={handleNavLinkClick}
          >
            Services
          </Link>
          {!isLoading && user && (
            <Link
              href="/request-service"
              className={styles.navLink}
              onClick={handleNavLinkClick}
            >
              Request Service
            </Link>
          )}
          <Link
            href="/about"
            className={styles.navLink}
            onClick={handleNavLinkClick}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={styles.navLink}
            onClick={handleNavLinkClick}
          >
            Contact
          </Link>
          {!isLoading && !user && (
            <Link
              href="/login"
              className={styles.loginBtn}
              onClick={handleNavLinkClick}
            >
              Login / Sign Up
            </Link>
          )}
        </div>

        {!isLoading && user && (
          <div className={styles.profileWrapper}>
            <button
              className={styles.profileIcon}
              onClick={() => setSidebarOpen(true)}
              aria-label="Open profile sidebar"
            >
              <img
                src="/images/user profile.avif"
                alt="Profile"
                style={{ width: "100%", height: "100%", borderRadius: "50%" }}
              />
            </button>
          </div>
        )}

        {isLoading && (
          <div className={styles.profileWrapper}>
            <div className={styles.loadingSpinner}></div>
          </div>
        )}

        {error && <div className={styles.errorMessage}>{error}</div>}
      </div>

      {sidebarOpen && (
        <div
          className={styles.sidebarOverlay}
          onClick={() => setSidebarOpen(false)}
        >
          <div className={styles.sidebar} onClick={(e) => e.stopPropagation()}>
            <div className={styles.sidebarHeader}>
              <button
                className={styles.closeButton}
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
              >
                ×
              </button>
              {user && (
                <div className={styles.userInfo}>
                  <div className={styles.userAvatarLarge}>
                    <div className={styles.userAvatarInner}>
                      <img
                        src="/images/user profile.avif"
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <h2>{user.name}</h2>
                  <p className={styles.userEmail}>{user.email}</p>
                </div>
              )}
            </div>

            <div className={styles.sidebarContent}>
              {user && (
                <>
                  {user.isAdmin !== true && (
                    <div className={styles.ordersSection}>
                      <h3>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h12l1 12H4L5 9z" /></svg>
                        Recent Orders
                      </h3>
                      {isOrdersLoading ? (
                        <div className="flex justify-center py-4">
                          <div className="w-6 h-6 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin"></div>
                        </div>
                      ) : orders.length > 0 ? (
                        <div className={styles.ordersList}>
                          {orders.slice(0, 3).map((order) => (
                            <div key={order.id} className={styles.orderItem}>
                              <span className={styles.orderService}>
                                {order.service_type}
                              </span>
                              <span className={styles.orderStatus}>
                                {order.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-6 bg-white/5 rounded-xl border border-white/5">
                          <p className="text-xs text-zinc-500">No active orders</p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className={styles.sidebarActions}>
                    {user.isAdmin !== true && hasPendingOtp && (
                      <button
                        className={`${styles.sidebarBtn} ${styles.sidebarBtnDanger}`}
                        onClick={() => {
                          setSidebarOpen(false);
                          router.push("/request-service?verify_otp=true");
                        }}
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Verify Requests ({pendingOtpOrders.length})
                      </button>
                    )}

                    {user.isAdmin !== true && (
                      <button
                        className={styles.sidebarBtn}
                        onClick={() => {
                          setSidebarOpen(false);
                          router.push("/my-orders");
                        }}
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                        My Order History
                      </button>
                    )}

                    <button
                      className={styles.sidebarBtn}
                      onClick={() => {
                        setSidebarOpen(false);
                        router.push("/profile");
                      }}
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                      Account Settings
                    </button>

                    {user.isAdmin === true && (
                      <button
                        className={`${styles.sidebarBtn} ${styles.sidebarBtnPrimary}`}
                        onClick={() => {
                          setSidebarOpen(false);
                          router.push("/blank_admin");
                        }}
                      >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                        Admin Dashboard
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className={styles.sidebarFooter}>
              <button className={styles.logoutBtn} onClick={handleLogout}>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                Logout
              </button>
              <button
                className={styles.deleteAccountSidebarBtn}
                onClick={() => setIsDeleteConfirmationOpen(true)}
              >
                Delete My Account
              </button>
            </div>
          </div>
        </div>
      )}

      {isOtpModalOpen && (
        <div className={styles.otpModalOverlay}>
          <div className={styles.otpModal}>
            <div className={styles.modalIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
              </svg>
            </div>
            <h3>Verify Deletion</h3>
            <p>
              A 6-digit security code has been sent to your email. Please enter it below to authorize this action.
            </p>
            <input
              type="text"
              value={otp}
              onChange={(e) => {
                const value = e.target.value;
                if (value.length <= 6 && /^[0-9]*$/.test(value)) {
                  setOtp(value);
                }
              }}
              className={styles.otpInput}
              placeholder="••••••"
              maxLength="6"
              autoFocus
            />
            {otpError && (
              <p className={styles.otpError}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="L18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                {otpError}
              </p>
            )}
            <div className={styles.otpActions}>
              <button
                className={`${styles.otpBtn} ${styles.cancel}`}
                onClick={() => {
                  setIsOtpModalOpen(false);
                  setOtp("");
                  setOtpError(null);
                }}
              >
                Cancel
              </button>
              <button
                className={`${styles.otpBtn} ${styles.confirm}`}
                onClick={handleOtpSubmit}
                disabled={otp.length !== 6}
              >
                Verify Code
              </button>
            </div>
          </div>
        </div>
      )}

      {isDeleteConfirmationOpen && (
        <div className={styles.otpModalOverlay}>
          <div className={`${styles.otpModal} ${styles.danger}`}>
            <div className={styles.modalIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="L12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>
            <h3>Delete Account?</h3>
            <p>
              This is a permanent action. You will lose access to all your orders, profile data, and history. Are you sure you want to proceed?
            </p>
            <div className={styles.otpActions}>
              <button
                className={`${styles.otpBtn} ${styles.cancel}`}
                onClick={() => setIsDeleteConfirmationOpen(false)}
              >
                Go Back
              </button>
              <button
                className={`${styles.otpBtn} ${styles.danger}`}
                onClick={() => {
                  setIsDeleteConfirmationOpen(false);
                  handleDeleteAccount();
                }}
              >
                Yes, Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {isFinalConfirmationOpen && (
        <div className={styles.otpModalOverlay}>
          <div className={`${styles.otpModal} ${styles.danger}`}>
            <div className={styles.modalIcon}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </div>
            <h3>Final Warning</h3>
            <p>
              Once confirmed, your account will be deleted immediately. This process cannot be reversed. Confirm one last time to proceed.
            </p>
            <div className={styles.otpActions}>
              <button
                className={`${styles.otpBtn} ${styles.cancel}`}
                onClick={() => setIsFinalConfirmationOpen(false)}
              >
                Wait, Stop!
              </button>
              <button
                className={`${styles.otpBtn} ${styles.danger}`}
                onClick={handleFinalDelete}
              >
                Delete Forever
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
