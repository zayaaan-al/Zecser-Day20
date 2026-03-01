import { useState } from "react";
import Button from "../ui/Button";
import Modal from "../ui/Modal";

export default function JobPostForm({ addJob }) {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full Time",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    let newErrors = {};

    if (!form.title.trim()) newErrors.title = "Job title is required";
    if (!form.company.trim()) newErrors.company = "Company name is required";
    if (!form.location.trim()) newErrors.location = "Location is required";
    if (!form.description.trim())
      newErrors.description = "Job description is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      addJob({
        ...form,
        id: Date.now(),
      });

      setShowPopup(true);

      // Reset form
      setForm({
        title: "",
        company: "",
        location: "",
        type: "Full Time",
        description: "",
      });
    }
  };

  return (
    <>
      <div className="bg-white shadow-md rounded-2xl p-6 space-y-6">

        <h3 className="text-lg font-semibold text-gray-800">
          Post New Job
        </h3>

        {/* Grid Inputs */}
        <div className="grid md:grid-cols-2 gap-4">

          <div>
            <input
              name="title"
              placeholder="Job Title"
              value={form.title}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
            {errors.title && (
              <p className="text-sm text-red-500 mt-1">{errors.title}</p>
            )}
          </div>

          <div>
            <input
              name="company"
              placeholder="Company Name"
              value={form.company}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
            {errors.company && (
              <p className="text-sm text-red-500 mt-1">{errors.company}</p>
            )}
          </div>

          <div>
            <input
              name="location"
              placeholder="Location"
              value={form.location}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
            {errors.location && (
              <p className="text-sm text-red-500 mt-1">{errors.location}</p>
            )}
          </div>

          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
          >
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Remote</option>
            <option>Internship</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <textarea
            name="description"
            placeholder="Job Description"
            value={form.description}
            onChange={handleChange}
            rows="4"
            className="w-full border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
          />
          {errors.description && (
            <p className="text-sm text-red-500 mt-1">
              {errors.description}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <Button className="min-w-[160px]" onClick={handleSubmit}>
            Post Job
          </Button>
        </div>

      </div>

      {/* Success Modal */}
      <Modal isOpen={showPopup} onClose={() => setShowPopup(false)}>
        <div className="text-center space-y-6">
          <h2 className="text-xl font-bold text-gray-800">
            Job Posted Successfully 🎉
          </h2>
          <p className="text-gray-600">
            Your job has been added to the job list.
          </p>
          <div className="flex justify-center">
            <Button
              className="min-w-[140px]"
              onClick={() => setShowPopup(false)}
            >
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}