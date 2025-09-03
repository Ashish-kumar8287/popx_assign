import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/register");
  };


  return (
    <div className="min-h-screen bg-[#F7F8F9] px-6 pb-10 ">
      <div className="max-w-sm mx-auto">
        {/* Header */}
        <div className="mt-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Signin to your
            <br />
            PopX account
          </h1>
          <p className="text-gray-500 text-sm">
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6 mt-7">
          {/* Email */}
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-[#F7F8F9] px-1 text-xs font-medium text-purple-600">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter email address"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="absolute -top-2 left-3 bg-[#F7F8F9] px-1 text-xs font-medium text-purple-600">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Enter password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
              required
            />
          </div>

          {/* Button */}
          <div className="">
            <button
              type="submit"
              className="w-full bg-gray-300 text-white py-[4px] rounded-lg font-semibold text-lg hover:bg-purple-700 transition-colors"
            >
              Login
            </button>
          </div>
        </form>
      </div>

    </div>
  );
};

export default Login;
