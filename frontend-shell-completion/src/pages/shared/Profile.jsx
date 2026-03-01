import { useState } from "react";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const [profile, setProfile] = useState({
    name: "Zay",
    role: "Frontend Developer",
    location: "Calicut, India",
    description:
      "Passionate MERN stack developer building scalable web applications.",
    skills: ["React", "Tailwind", "Node.js"],
    resume: null,
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSkillAdd = (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      e.preventDefault();
      setProfile({
        ...profile,
        skills: [...profile.skills, e.target.value.trim()],
      });
      e.target.value = "";
    }
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfile({ ...profile, resume: file.name });
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    setShowPopup(true);
  };

  return (
    <>
<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* PROFILE HEADER CARD */}
<div className="bg-white rounded-2xl shadow-md p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

  {/* Left Side */}
  <div className="flex items-center gap-6">
    <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-3xl font-bold text-white shadow-md">
      {profile.name.charAt(0)}
    </div>

    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        {profile.name}
      </h2>
      <p className="text-gray-600">{profile.role}</p>
      <p className="text-sm text-gray-400">{profile.location}</p>
    </div>
  </div>

  {/* Right Side Button */}
  <div className="flex justify-end w-full sm:w-auto">
  <Button
    variant={isEditing ? "secondary" : "primary"}
    className="w-full sm:w-40"
    onClick={() => setIsEditing(!isEditing)}
  >
    {isEditing ? "Cancel" : "Edit Profile"}
  </Button>
</div>
</div>

        {/* ABOUT SECTION */}
        <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">
            About
          </h3>

          <textarea
            name="description"
            value={profile.description}
            onChange={handleChange}
            rows="4"
            disabled={!isEditing}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 resize-none"
          />
        </div>

        {/* DETAILS SECTION */}
        <div className="bg-white rounded-2xl shadow-md p-6 grid md:grid-cols-2 gap-6">

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Name</label>
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              disabled={!isEditing}
              className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium">Role</label>
            <input
              name="role"
              value={profile.role}
              onChange={handleChange}
              disabled={!isEditing}
              className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
            />
          </div>

          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-sm font-medium">Location</label>
            <input
              name="location"
              value={profile.location}
              onChange={handleChange}
              disabled={!isEditing}
              className="border rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
            />
          </div>
        </div>

        {/* SKILLS SECTION */}
        <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Skills
          </h3>

          <div className="flex flex-wrap gap-3">
            {profile.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-blue-50 text-blue-600 px-4 py-1 rounded-full text-sm font-medium border border-blue-200"
              >
                {skill}
              </span>
            ))}
          </div>

          {isEditing && (
            <input
              type="text"
              placeholder="Add skill and press Enter"
              onKeyDown={handleSkillAdd}
              className="mt-3 border rounded-xl px-4 py-2 w-full focus:ring-2 focus:ring-blue-500"
            />
          )}
        </div>
{/* RESUME SECTION */}
<div className="bg-white rounded-2xl shadow-md p-6 space-y-4 overflow-hidden">
  <h3 className="text-lg font-semibold text-gray-800">
    Resume
  </h3>

  {/* VIEW MODE */}
  {!isEditing && (
    <>
      {profile.resume ? (
        <p className="text-sm text-green-600 break-words">
          Uploaded: {profile.resume}
        </p>
      ) : (
        <p className="text-sm text-gray-400 italic">
          No resume uploaded yet.
        </p>
      )}
    </>
  )}

  {/* EDIT MODE */}
  {isEditing && (
    <div className="space-y-4">

      {profile.resume ? (
        <>
          <p className="text-sm text-gray-700 break-words">
            Current: {profile.resume}
          </p>

          <div className="flex flex-col sm:flex-row gap-3">

            {/* Replace Button */}
            <label className="cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-xl text-center hover:bg-blue-700 transition">
              Replace Resume
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
                className="hidden"
              />
            </label>

            {/* Remove Button */}
            <button
              onClick={() =>
                setProfile({ ...profile, resume: null })
              }
              className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
            >
              Remove
            </button>
          </div>
        </>
      ) : (
        <>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleResumeUpload}
            className="w-full border rounded-xl px-4 py-2 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700"
          />

          <p className="text-xs text-gray-400">
            Upload your resume in PDF, DOC, or DOCX format.
          </p>
        </>
      )}
    </div>
  )}
</div>

        {/* SAVE BUTTON */}
        {isEditing && (
          <div className="flex justify-end">
            <Button
              className="w-full sm:w-auto"
              onClick={handleSave}
            >
              Save Changes
            </Button>
          </div>
        )}
      </div>

      {/* POPUP */}
      <Modal isOpen={showPopup} onClose={() => setShowPopup(false)}>
  <div className="text-center space-y-6">

    <h2 className="text-xl font-bold text-gray-800">
      Profile Updated Successfully 🎉
    </h2>

    <p className="text-gray-600">
      Your profile information has been saved.
    </p>

    <div className="flex justify-center">
      <Button
        className="w-32"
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