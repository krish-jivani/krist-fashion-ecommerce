import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  logoutUser,
  updateCurrentUserProfile,
} from "../redux/feature/authSlice";
import {
  FaArrowRight,
  FaBox,
  FaCog,
  FaHome,
  FaMapMarkerAlt,
  FaPencilAlt,
  FaSignOutAlt,
  FaStar,
  FaUser,
} from "react-icons/fa";
import { formatINR } from "../utils/currency";
import {
  addAddress,
  removeAddress,
  setDefaultAddress,
  setSetting,
} from "../redux/feature/profileSlice";
import AddressModal from "../component/AddressModal";
import { fetchOrders } from "../redux/feature/orderSlice";

const SectionCard = ({ title, children, action }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      {action}
    </div>
    {children}
  </div>
);

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector(
    (s) => s.auth || { isAuthenticated: false, user: null },
  );

  // Check if user is logged in
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [isAuthenticated, navigate]);
  const wishlistCount = useSelector((s) => s.wishList?.items?.length || 0);

  const displayName = user?.name || user?.username || "Guest User";
  const displayEmail = user?.email || "guest@example.com";
  const avatarUrl = useMemo(() => {
    if (user?.avatar) {
      return user.avatar;
    }

    const seed = encodeURIComponent(user?.email || displayName || "guest");
    return `https://api.dicebear.com/9.x/notionists-neutral/svg?seed=${seed}`;
  }, [displayName, user?.avatar, user?.email]);

  const [activeTab, setActiveTab] = useState("overview");
  const profile = useSelector((s) => s.profile);
  const reduxOrders = useSelector((s) => s.orders?.orders || []);
  const addresses = profile?.addresses || [];
  const settings = profile?.settings || {
    emailNotifications: true,
    smsAlerts: false,
    marketingEmails: true,
  };

  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    country: "",
    zipCode: "",
  });

  useEffect(() => {
    setProfileForm({
      name: user?.name || user?.username || "",
      phone: user?.phone || "",
      street: user?.address?.street || "",
      city: user?.address?.city || "",
      state: user?.address?.state || "",
      country: user?.address?.country || "",
      zipCode: user?.address?.zipCode || "",
    });
  }, [user]);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchOrders());
    }
  }, [dispatch, isAuthenticated]);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  const handleProfileInputChange = (event) => {
    const { name, value } = event.target;
    setProfileForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfileUpdate = async (event) => {
    event.preventDefault();
    setProfileError("");
    setProfileSuccess("");

    if (!profileForm.name.trim()) {
      setProfileError("Name is required");
      return;
    }

    try {
      setIsSavingProfile(true);
      await dispatch(
        updateCurrentUserProfile({
          name: profileForm.name.trim(),
          phone: profileForm.phone.trim(),
          address: {
            street: profileForm.street.trim(),
            city: profileForm.city.trim(),
            state: profileForm.state.trim(),
            country: profileForm.country.trim(),
            zipCode: profileForm.zipCode.trim(),
          },
        }),
      ).unwrap();
      setProfileSuccess("Profile updated successfully");
      setIsEditProfileOpen(false);
    } catch (error) {
      setProfileError(error || "Failed to update profile");
    } finally {
      setIsSavingProfile(false);
    }
  };

  const roleLabel = user?.role === "admin" ? "Admin" : "Member";
  const roleEmoji = user?.role === "admin" ? "👑" : "✨";

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 py-16">
          <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 text-center">
            <FaUser className="mx-auto text-5xl text-indigo-600 mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Your Profile
            </h1>
            <p className="text-gray-600 mb-8">
              Sign in to view your orders, wishlist, addresses and more.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/login"
                className="bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-black"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-6 py-3 rounded-xl font-semibold border border-gray-300 text-gray-900 hover:bg-gray-100"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-linear-to-br from-gray-100 to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 md:p-8 flex flex-col md:flex-row items-center md:items-end gap-6">
              <img
                src={avatarUrl}
                alt={displayName}
                className="w-28 h-28 rounded-full bg-gray-100 border border-gray-200 object-cover"
              />
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
                  {displayName}
                </h1>
                <p className="text-gray-600">{displayEmail}</p>
                <div className="mt-3 flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
                    Verified
                  </span>
                  <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold">
                    {roleEmoji} {roleLabel}
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => {
                    setProfileError("");
                    setProfileSuccess("");
                    setIsEditProfileOpen(true);
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl border border-gray-300 text-gray-900 hover:bg-gray-100 flex items-center justify-center gap-2"
                >
                  <FaPencilAlt /> Edit Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-gray-900 text-white hover:bg-black flex items-center justify-center gap-2"
                >
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="px-4">
              <div className="flex gap-2 overflow-x-auto pb-3">
                {[
                  { key: "overview", label: "Overview", icon: <FaUser /> },
                  { key: "orders", label: "Orders", icon: <FaBox /> },
                  { key: "wishlist", label: "Wishlist", icon: <FaStar /> },
                  {
                    key: "addresses",
                    label: "Addresses",
                    icon: <FaMapMarkerAlt />,
                  },
                  { key: "settings", label: "Settings", icon: <FaCog /> },
                ].map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setActiveTab(t.key)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-semibold transition-all ${
                      activeTab === t.key
                        ? "bg-gray-900 text-white border-gray-900"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                    }`}
                  >
                    {t.icon} {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 bg-white border-t border-gray-100">
              {activeTab === "overview" && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <SectionCard title="Quick Stats">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="bg-gray-50 rounded-xl p-4 text-center">
                        <p className="text-2xl font-extrabold text-gray-900">
                          {reduxOrders.length}
                        </p>
                        <p className="text-xs text-gray-600">Orders</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 text-center">
                        <p className="text-2xl font-extrabold text-gray-900">
                          {wishlistCount}
                        </p>
                        <p className="text-xs text-gray-600">Wishlist</p>
                      </div>
                      <div className="bg-gray-50 rounded-xl p-4 text-center">
                        <p className="text-2xl font-extrabold text-gray-900">
                          {addresses.length}
                        </p>
                        <p className="text-xs text-gray-600">Addresses</p>
                      </div>
                    </div>
                  </SectionCard>
                  <SectionCard title="Recent Order">
                    {reduxOrders.slice(0, 1).map((o) => (
                      <button
                        key={o.orderNumber || o._id || o.id}
                        onClick={() => navigate("/orders")}
                        className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-gray-50 p-2 rounded-lg transition"
                      >
                        <div className="text-left">
                          <p className="font-semibold text-gray-900">
                            {o.orderNumber || o._id || o.id}
                          </p>
                          <p className="text-sm text-gray-600">
                            {new Date(o.createdAt).toLocaleDateString()} •{" "}
                            {o.items?.length || 0} items
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">
                            {formatINR(o.total)}
                          </p>
                          <p className="text-sm text-green-600">
                            {o.orderStatus || o.status}
                          </p>
                        </div>
                      </button>
                    ))}
                    <div className="mt-4 text-right">
                      <button
                        onClick={() => navigate("/orders")}
                        className="text-gray-900 font-semibold inline-flex items-center gap-2 hover:text-indigo-600"
                      >
                        View all <FaArrowRight />
                      </button>
                    </div>
                  </SectionCard>
                  <SectionCard title="Quick Links">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Link
                        to="/wishList"
                        className="px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-center font-semibold text-gray-900"
                      >
                        Go to Wishlist
                      </Link>
                      <Link
                        to="/cart"
                        className="px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-center font-semibold text-gray-900"
                      >
                        Go to Cart
                      </Link>
                      <button
                        onClick={() => setActiveTab("addresses")}
                        className="px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-center font-semibold text-gray-900"
                      >
                        Manage Addresses
                      </button>
                      <button
                        onClick={() => setActiveTab("settings")}
                        className="px-4 py-3 rounded-xl bg-gray-50 hover:bg-gray-100 text-center font-semibold text-gray-900"
                      >
                        Settings
                      </button>
                    </div>
                  </SectionCard>
                </div>
              )}

              {activeTab === "orders" && (
                <SectionCard
                  title="Your Orders"
                  action={
                    <Link
                      to="/orders"
                      className="px-3 py-2 rounded-xl border border-gray-300 text-gray-900 hover:bg-gray-100 text-sm font-semibold"
                    >
                      View All Orders
                    </Link>
                  }
                >
                  <div className="divide-y divide-gray-100">
                    {reduxOrders.length === 0 && (
                      <p className="text-gray-600 py-4">
                        No orders yet.{" "}
                        <Link
                          to="/product"
                          className="text-indigo-600 font-semibold"
                        >
                          Start shopping
                        </Link>
                      </p>
                    )}
                    {reduxOrders.map((o) => (
                      <button
                        key={o.orderNumber || o._id || o.id}
                        onClick={() => navigate("/orders")}
                        className="w-full py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-gray-50 px-2 rounded-lg transition text-left"
                      >
                        <div>
                          <p className="font-semibold text-gray-900">
                            {o.orderNumber || o._id || o.id}
                          </p>
                          <p className="text-sm text-gray-600">
                            {new Date(o.createdAt).toLocaleDateString()} •{" "}
                            {o.items?.length || 0} items
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">
                            {formatINR(o.total)}
                          </p>
                          <p
                            className={
                              (
                                o.orderStatus ||
                                o.status ||
                                ""
                              ).toLowerCase() === "delivered"
                                ? "text-sm text-green-600"
                                : "text-sm text-amber-600"
                            }
                          >
                            {o.orderStatus || o.status}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </SectionCard>
              )}

              {activeTab === "wishlist" && (
                <SectionCard
                  title="Wishlist"
                  action={
                    <Link
                      to="/wishList"
                      className="text-sm font-semibold text-gray-900 inline-flex items-center gap-2"
                    >
                      Open Wishlist <FaArrowRight />
                    </Link>
                  }
                >
                  <p className="text-gray-600">
                    You have{" "}
                    <span className="font-semibold text-gray-900">
                      {wishlistCount}
                    </span>{" "}
                    items in your wishlist.
                  </p>
                </SectionCard>
              )}

              {activeTab === "addresses" && (
                <SectionCard
                  title="Saved Addresses"
                  action={
                    <button
                      className="px-3 py-2 rounded-xl border border-gray-300 text-gray-900 hover:bg-gray-100"
                      onClick={() => setIsAddressModalOpen(true)}
                    >
                      Add New
                    </button>
                  }
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {addresses.length === 0 && (
                      <p className="text-gray-600">
                        No saved addresses. Add one to checkout faster.
                      </p>
                    )}
                    {addresses.map((a) => (
                      <div
                        key={a.id}
                        className="rounded-2xl border border-gray-200 p-4"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <FaHome className="text-gray-600" />
                          <p className="font-semibold text-gray-900">
                            {a.label}{" "}
                            {a.isDefault && (
                              <span className="ml-2 px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                                Default
                              </span>
                            )}
                          </p>
                        </div>
                        <p className="text-sm text-gray-700">{a.name}</p>
                        <p className="text-sm text-gray-600">{a.address}</p>
                        <p className="text-sm text-gray-600">{a.phone}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            className="px-3 py-2 rounded-xl border border-gray-300 text-gray-900 hover:bg-gray-100"
                            onClick={() => alert("Edit via modal coming soon")}
                          >
                            Edit
                          </button>
                          <button
                            className="px-3 py-2 rounded-xl border border-gray-300 text-gray-900 hover:bg-gray-100"
                            onClick={() => dispatch(removeAddress(a.id))}
                          >
                            Remove
                          </button>
                          {!a.isDefault && (
                            <button
                              className="px-3 py-2 rounded-xl border border-gray-300 text-gray-900 hover:bg-gray-100"
                              onClick={() => dispatch(setDefaultAddress(a.id))}
                            >
                              Set Default
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </SectionCard>
              )}

              {activeTab === "settings" && (
                <SectionCard title="Settings">
                  <div className="space-y-4">
                    {[
                      {
                        key: "emailNotifications",
                        label: "Email notifications",
                      },
                      { key: "smsAlerts", label: "SMS alerts" },
                      { key: "marketingEmails", label: "Marketing emails" },
                    ].map((s) => (
                      <label
                        key={s.key}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gray-50 rounded-xl p-4"
                      >
                        <span className="text-gray-900 font-medium">
                          {s.label}
                        </span>
                        <input
                          type="checkbox"
                          className="w-5 h-5 accent-gray-900"
                          checked={!!settings[s.key]}
                          onChange={(e) =>
                            dispatch(
                              setSetting({
                                key: s.key,
                                value: e.target.checked,
                              }),
                            )
                          }
                        />
                      </label>
                    ))}
                  </div>
                </SectionCard>
              )}
            </div>
          </div>
        </div>
      </section>
      <AddressModal
        open={isAddressModalOpen}
        onClose={() => setIsAddressModalOpen(false)}
        onSubmit={(payload) => {
          const id = Date.now();
          const data = { id, ...payload };
          dispatch(addAddress(data));
          if (payload.isDefault) dispatch(setDefaultAddress(id));
          setIsAddressModalOpen(false);
        }}
      />

      {isEditProfileOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                Edit Profile
              </h3>
              <button
                className="px-3 py-1 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
                onClick={() => setIsEditProfileOpen(false)}
                type="button"
              >
                Close
              </button>
            </div>

            <form className="p-5 space-y-4" onSubmit={handleProfileUpdate}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={profileForm.name}
                    onChange={handleProfileInputChange}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    Phone
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={profileForm.phone}
                    onChange={handleProfileInputChange}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    ZIP Code
                  </label>
                  <input
                    type="text"
                    name="zipCode"
                    value={profileForm.zipCode}
                    onChange={handleProfileInputChange}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Street
                  </label>
                  <input
                    type="text"
                    name="street"
                    value={profileForm.street}
                    onChange={handleProfileInputChange}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={profileForm.city}
                    onChange={handleProfileInputChange}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700">
                    State
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={profileForm.state}
                    onChange={handleProfileInputChange}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Country
                  </label>
                  <input
                    type="text"
                    name="country"
                    value={profileForm.country}
                    onChange={handleProfileInputChange}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
                  />
                </div>
              </div>

              {profileError && (
                <p className="text-sm font-medium text-red-600">
                  {profileError}
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3 sm:justify-end pt-2">
                <button
                  type="button"
                  className="px-4 py-2 rounded-xl border border-gray-300 text-gray-800 hover:bg-gray-100"
                  onClick={() => setIsEditProfileOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-gray-900 text-white hover:bg-black disabled:opacity-60"
                  disabled={isSavingProfile}
                >
                  {isSavingProfile ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {profileSuccess && (
        <div className="fixed bottom-4 right-4 z-50 px-4 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold shadow-lg">
          {profileSuccess}
        </div>
      )}
    </div>
  );
};

export default Profile;
