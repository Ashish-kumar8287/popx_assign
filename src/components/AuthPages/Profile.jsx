import { Camera } from "lucide-react";
import { useLocation } from "react-router-dom";

function Profile() {
  const location = useLocation();
  const formData = location.state;
  console.log(formData);

  return (
    <div className="min-h-screen bg-[#F7F8F9] ">
      <div>
        <div className="mb-2 px-6 py-4 bg-[#ffffff]">
          <h1 className="text-md font-semibold text-[#1D2226]">
            Account Settings
          </h1>
        </div>
      </div>

      <div className=" bg-[#F7F8F9]">
        {/* Header */}

        {/* Profile Section */}
        <div className=" rounded-lg p-4 mb-2 ">
          <div className="flex items-center space-x-4">
            {/* Profile Image */}
            <div className="relative">
              <img
                src="/user_placeholder.jpg"
                alt="Profile"
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                <Camera size={10} color="white" />
              </div>
            </div>

            {/* Profile Info */}
            <div>
              <h2 className="font-semibold text-gray-800 text-lg">
                {formData?.fullName ?? "Marry Doe"}
              </h2>
              <p className="text-[#1D2226] text-sm">{formData?.emailAddress ?? "marry@gmail.com"}</p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className=" rounded-lg p-4 pt-0 ">
          <p className="text-[#1D2226] text-xs leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consectetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Lorem ipsum dolor sit amet.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
