import React from "react";
import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";

const ReportModal = ({ isOpen, onClose, onAddItem }) => {
  //lets set a form data
  const [formData, setFormData] = useState({
    title: "",
    type: "lost",
    location: "",
    description: "",
    contact: "",
    Image: "",
  });

  //not open return nothing
  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  //Image handling logic
  const handleImageChange = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onloadend = () => {
    setFormData(prev => ({
      ...prev,
      image: reader.result
    }));
  };

  reader.readAsDataURL(file);
};
  //handling submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const newItem = {
      id: Date.now(),
      ...formData,
      resolved: false,
      date: new Date().toISOString(),
      resolveKey: Math.random().toString(36).substring(2, 8),
    };
    console.log(newItem, ":new Itemmm");

    onAddItem(newItem);
    toast.custom(
      (t) => (
        <div
          className={`${
            t.visible ? "animate-enter" : "animate-leave"
          } max-w-md w-full bg-white shadow-lg rounded-xl border p-4 flex flex-col gap-3`}
        >
          <div className="flex justify-between items-start">
            <h4 className="font-semibold text-gray-800 text-sm">
              Save this resolve key
            </h4>

            <button
              onClick={() => toast.dismiss(t.id)}
              className="text-gray-400 hover:text-gray-600 text-sm"
            >
              ✕
            </button>
          </div>

          <div className="flex items-center justify-between bg-gray-100 px-3 py-2 rounded-lg">
            <span className="font-mono text-sm text-gray-700">
              {newItem.resolveKey}
            </span>

            <button
              onClick={() => {
                navigator.clipboard.writeText(newItem.resolveKey);
                toast.success("Copied to clipboard ✅");
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 rounded-lg transition"
            >
              Copy
            </button>
          </div>

          <p className="text-xs text-gray-500">
            Keep this key safe. You’ll need it to mark the item as resolved.
          </p>
        </div>
      ),
      { duration: 8000 },
    );

    onClose();

    setFormData({
      title: "",
      type: "lost",
      location: "",
      description: "",
      contact: "",
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
        <h2 className="text-xl font-bold mb-4">Report Item</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
         <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="w-full p-2 border rounded-lg"
          />
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Item Title"
            className="w-full p-2 border rounded-lg"
            required
          />

          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
          >
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>

          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Location"
            className="w-full p-2 border rounded-lg"
            required
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full p-2 border rounded-lg"
            required
          />

          <input
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Contact Info"
            className="w-full p-2 border rounded-lg"
            required
          />

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportModal;