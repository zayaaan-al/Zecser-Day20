import { useState } from "react";
import Button from "../ui/Button";
import Modal from "../ui/Modal";

export default function JobCard() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 p-6 flex flex-col justify-between">

        {/* Top Section */}
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-gray-800">
            Frontend Developer
          </h3>

          <span className="inline-block bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full">
            TechCorp
          </span>

          <p className="text-sm text-gray-500">
            Remote • Full Time
          </p>

          <p className="text-gray-600 text-sm">
            We are looking for a passionate React developer
            to build scalable frontend applications.
          </p>
        </div>

        {/* Apply Button */}
        <div className="mt-6 flex justify-center">
          <Button
            className="w-full sm:w-44"
            onClick={() => setOpen(true)}
          >
            Apply Now
          </Button>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={open} onClose={() => setOpen(false)}>
  <div className="text-center space-y-6">

    <h2 className="text-xl font-bold text-gray-800">
      Application Submitted 🎉
    </h2>

    <p className="text-gray-600">
      Your application has been successfully submitted.
    </p>

    <div className="flex justify-center">
      <Button
        className="min-w-[140px]"
        onClick={() => setOpen(false)}
      >
        Close
      </Button>
    </div>

  </div>
</Modal>
    </>
  );
}