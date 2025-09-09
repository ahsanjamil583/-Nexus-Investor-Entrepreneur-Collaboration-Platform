import React, { useContext, useState } from "react";
import { InternshipContext } from "../../context/Context";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function DetailPage() {
  const [formData, setFormData] = useState({
    company: "",
    about: "",
    location: "",
    overview: "",
    stage: "",       
    interests: "",   
    investemnts: "",
    fund: "",
    image: "",
  });

  const { user } = useContext(InternshipContext);
  const navigate = useNavigate();

  // simple input change
  function onHandleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function postDetail(e) {
  e.preventDefault();

  const payload = {
    ...formData,
    stage: formData.stage
      ? [JSON.stringify(formData.stage.split(",").map((v) => v.trim()).filter(Boolean))]
      : [],
    interests: formData.interests
      ? [JSON.stringify(formData.interests.split(",").map((v) => v.trim()).filter(Boolean))]
      : [],
    user: user?.id,
  };

  try {
    const response = await axios.post(
      "http://localhost:4013/userDetails",
      payload
    );
    console.log("SUCCESS:", response.data);
    navigate("/dashboard/entrepreneur");
  } catch (error) {
    console.error("POST FAILED:", error.response?.data || error.message);
  }
}


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Investor / Entrepreneur Company Details
        </h2>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={postDetail}>
          <input name="company" value={formData.company} onChange={onHandleChange}
            type="text" placeholder="Company"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 bg-white focus:ring-blue-500"
          />
          <input name="about" value={formData.about} onChange={onHandleChange}
            type="text" placeholder="About"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 bg-white focus:ring-blue-500"
          />
          <input name="overview" value={formData.overview} onChange={onHandleChange}
            type="text" placeholder="Overview"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 bg-white focus:ring-blue-500"
          />
          <input name="image" value={formData.image} onChange={onHandleChange}
            type="text" placeholder="Image URL"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 bg-white focus:ring-blue-500"
          />
          <input name="location" value={formData.location} onChange={onHandleChange}
            type="text" placeholder="Location"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 bg-white focus:ring-blue-500"
          />
          <input name="fund" value={formData.fund} onChange={onHandleChange}
            type="text" placeholder="Fund"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 bg-white focus:ring-blue-500"
          />
          <input name="investemnts" value={formData.investemnts} onChange={onHandleChange}
            type="text" placeholder="Investments"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 bg-white focus:ring-blue-500"
          />
          <input name="stage" value={formData.stage} onChange={onHandleChange}
            type="text" placeholder="Stage (comma separated)"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 bg-white focus:ring-blue-500"
          />
          <input name="interests" value={formData.interests} onChange={onHandleChange}
            type="text" placeholder="Interests (comma separated)"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 bg-white focus:ring-blue-500 md:col-span-2"
          />

          <button type="submit"
            className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg py-2 mt-2 transition">
            Save Details
          </button>
        </form>
      </div>
    </div>
  );
}
