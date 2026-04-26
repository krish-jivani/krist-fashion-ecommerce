import React, { useMemo, useState } from "react";

const TextField = ({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  required,
  name,
}) => (
  <label className="block">
    <span className="block text-sm font-semibold text-gray-900 mb-2">
      {label}
    </span>
    <input
      type={type}
      name={name}
      required={required}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-gray-900 transition bg-white text-gray-900"
    />
  </label>
);

const SelectField = ({
  label,
  value,
  onChange,
  options,
  placeholder,
  name,
}) => (
  <label className="block">
    <span className="block text-sm font-semibold text-gray-900 mb-2">
      {label}
    </span>
    <select
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-gray-900 transition bg-white text-gray-900"
    >
      <option value="">{placeholder}</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </label>
);

const defaultCities = [
  "Bengaluru",
  "Mumbai",
  "Delhi",
  "Kolkata",
  "Chennai",
  "Hyderabad",
];
const defaultStates = [
  "Karnataka",
  "Maharashtra",
  "Delhi",
  "West Bengal",
  "Tamil Nadu",
  "Telangana",
];

const AddressModal = ({ open, onClose, onSubmit }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [state, setStateVal] = useState("");
  const [isDefault, setIsDefault] = useState(false);
  const [errors, setErrors] = useState({});

  const addressString = useMemo(() => {
    const parts = [line1, line2, city && `${city} - ${pincode}`, state];
    return parts.filter(Boolean).join(", ");
  }, [line1, line2, city, pincode, state]);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Name is required";
    if (!/^[0-9]{10,15}$/.test(phone)) e.phone = "Enter a valid phone number";
    if (!line1.trim()) e.line1 = "Address line is required";
    if (!line2.trim()) e.line2 = "Area/Street is required";
    if (!city) e.city = "City is required";
    if (!state) e.state = "State is required";
    if (!/^[0-9]{4,7}$/.test(pincode)) e.pincode = "Enter a valid pin code";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      label: "Home",
      name,
      phone,
      address: addressString,
      line1,
      line2,
      city,
      state,
      pincode,
      isDefault,
    });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <form
          onSubmit={submit}
          className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-gray-200 p-6"
        >
          <h2 className="text-lg font-extrabold text-gray-900 mb-4">
            Add a new address
          </h2>

          <div className="grid grid-cols-1 gap-4">
            <TextField
              label="Name"
              placeholder="Enter Name"
              value={name}
              onChange={setName}
              required
              name="name"
            />
            {errors.name && (
              <p className="text-red-600 text-sm">{errors.name}</p>
            )}

            <TextField
              label="Mobile Number"
              placeholder="Enter Mobile Number"
              value={phone}
              onChange={setPhone}
              required
              name="phone"
            />
            {errors.phone && (
              <p className="text-red-600 text-sm">{errors.phone}</p>
            )}

            <TextField
              label="Flat, House no., Building, Company, Apartment"
              placeholder="Address line"
              value={line1}
              onChange={setLine1}
              required
              name="line1"
            />
            {errors.line1 && (
              <p className="text-red-600 text-sm">{errors.line1}</p>
            )}

            <TextField
              label="Area, Colony, Street, Sector, Village"
              placeholder="Area/Street"
              value={line2}
              onChange={setLine2}
              required
              name="line2"
            />
            {errors.line2 && (
              <p className="text-red-600 text-sm">{errors.line2}</p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SelectField
                label="City"
                value={city}
                onChange={setCity}
                options={defaultCities}
                placeholder="Select City"
                name="city"
              />
              <TextField
                label="Pin Code"
                placeholder="Enter Pin Code"
                value={pincode}
                onChange={setPincode}
                required
                name="pincode"
              />
            </div>
            {errors.city && (
              <p className="text-red-600 text-sm">{errors.city}</p>
            )}
            {errors.pincode && (
              <p className="text-red-600 text-sm">{errors.pincode}</p>
            )}

            <SelectField
              label="State"
              value={state}
              onChange={setStateVal}
              options={defaultStates}
              placeholder="Select State"
              name="state"
            />
            {errors.state && (
              <p className="text-red-600 text-sm">{errors.state}</p>
            )}

            <label className="flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                checked={isDefault}
                onChange={(e) => setIsDefault(e.target.checked)}
                className="w-4 h-4"
              />
              <span className="text-sm text-gray-700">
                Use as my default address
              </span>
            </label>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-3 rounded-xl border-2 border-gray-300 text-gray-900 font-semibold hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-black"
            >
              Add New Address
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddressModal;
