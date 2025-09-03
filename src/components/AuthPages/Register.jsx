import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerFormData } from "../../constant/registerFormData";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    emailAddress: "",
    password: "",
    companyName: "",
    isAgency: "yes",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.phoneNumber.length !== 10) {
      alert("Phone number must be exactly 10 digits!");
      return;
    }
    console.log(formData);

    navigate("/profile", { state: formData });
  };

  return (
    <div className="h-screen bg-[#F7F8F9] flex justify-center ">
      <div className="w-full max-w-sm px-4">
        {/* Header */}
        <div className="py-6">
          <h1 className="text-xl font-bold text-gray-800 leading-snug">
            Create your <br /> PopX account
          </h1>
        </div>

        {/* Registration Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col h-[calc(100vh-160px)] space-y-5"
        >
          {/* Inputs */}
          <div className="flex flex-col space-y-4 flex-none">
            {registerFormData.map((field) => (
              <div key={field.name} className="relative">
                <label className="absolute -top-2 left-3 bg-white px-1 text-xs font-medium text-[#743ae9]">
                  {field.label}
                  {field.required && (
                    <span className="text-[#DD4A3D]">*</span>
                  )}
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.placeholder}
                  value={formData[field.name]}
                  onChange={handleInputChange}
                  pattern={field.pattern || undefined}
                  className="w-full px-3 py-[6px] border border-gray-300 rounded-md text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#743ae9]"
                  required={field.required}
                />
              </div>
            ))}
          </div>

          {/* Agency + Submit Button */}
          <div className="flex flex-col justify-between flex-1">
            {/* Agency Selection */}
            <div>
              <p className="text-gray-700 text-sm font-medium mb-2">
                Are you an Agency?<span className="text-[#DD4A3D]">*</span>
              </p>
              <div className="flex space-x-5">
                {["yes", "no"].map((option) => (
                  <label
                    key={option}
                    className="flex items-center text-sm text-gray-800"
                  >
                    <input
                      type="radio"
                      name="isAgency"
                      value={option}
                      checked={formData.isAgency === option}
                      onChange={handleInputChange}
                      className="w-4 h-4 accent-[#6C25FF]"
                    />
                    <span className="ml-2">
                      {option === "yes" ? "Yes" : "No"}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-[#6C25FF] text-white py-2.5 rounded-md font-semibold text-sm hover:bg-[#5a1ed1] transition mt-4"
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
