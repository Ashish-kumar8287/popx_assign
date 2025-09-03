import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, House } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const Fotter = () => {
  const [pageNum, setPageNum] = useState(1);
  const navigate = useNavigate();
  const location = useLocation();

  // Map pathnames to page numbers
  const routeToPageNum = {
    "/": 1,
    "/login": 2,
    "/register": 3,
    "/profile": 4,
  };

  // Sync pageNum whenever route changes
  useEffect(() => {
    setPageNum(routeToPageNum[location.pathname] || 1);
  }, [location?.pathname]);

  const goToLandingPageHandler = () => {
    navigate("/");
  };

  //   this is for changing route accordin to pathName
  const goToNextPage = () => {
    switch (location.pathname) {
      case "/":
        navigate("/login");
        break;
      case "/login":
        navigate("/register");
        break;
      case "/register":
        navigate("/profile");
        break;
      default:
        break;
    }
  };

  //  this is for changing route accordin to pathName
  const goToPrevPage = () => {
    switch (location.pathname) {
      case "/profile":
        navigate("/register");
        break;
      case "/register":
        navigate("/login");
        break;
      case "/login":
        navigate("/");
        break;
      default:
        break;
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white py-4">
      <div className="flex items-center justify-center gap-4 text-gray-600">
        <House
          size={22}
          className="text-violet-600 cursor-pointer"
          onClick={goToLandingPageHandler}
        />
        <ChevronLeft
          size={20}
          className="cursor-pointer hover:text-violet-600"
          onClick={goToPrevPage}
        />
        <p className="text-sm font-medium">
          {pageNum} of {Object.keys(routeToPageNum)?.length}
        </p>
        <ChevronRight
          size={20}
          className="cursor-pointer hover:text-violet-600"
          onClick={goToNextPage}
        />
      </div>
    </div>
  );
};

export default Fotter;
