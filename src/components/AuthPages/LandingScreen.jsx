import { useNavigate } from "react-router-dom";

const LandingScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[90vh] items-center bg-[#F7F8F9] flex flex-col justify-between h-full">
      {/* this is blank container */}
      <div></div>
      
      <div className="px-6 rounded-lg shadow-sm w-full max-w-md ">
        {/* Heading Section */}
        <div className="mb-8 ">
          <h1 className="text-2xl text-gray-900 mb-2 font-semibold">
            Welcome to PopX
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed font-semibold">
            Lorem ipsum dolor sit amet,
            <br /> consectetur adipiscing elit,
          </p>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate("/register")}
            className="w-full bg-[#6C25FF] text-white py-3 rounded-md font-semibold text-sm hover:bg-[#5a1ed1] transition"
          >
            Create Account
          </button>
          <button
            onClick={() => navigate("/login")}
            className="w-full bg-[#c4bed1] text-[#1D1D1D] py-3 rounded-md font-semibold text-sm hover:bg-[#b0a7c7] transition"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingScreen;
