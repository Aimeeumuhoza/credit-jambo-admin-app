import {  Menu } from "lucide-react";
import { Link } from "react-router-dom";

const TopBar = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  const username = localStorage.getItem("userName") 
  console.log("TopBar username:", username);
  return (
    <div className="bg-white shadow h-16 flex items-center justify-between px-6 fixed top-0 left-0 w-full z-50 ">
      {/* Left Section: Sidebar Toggle & Logo */}
      <div className="flex items-center space-x-4">
        <button onClick={toggleSidebar} className="text-gray-700 md:hidden">
          <Menu size={24} />
        </button>
        <Link to="/" className="flex items-center space-x-2">
          {/* <img src={logo} alt="QuickHouse Logo" className="h-16" /> */}
          <h1 className="text-4xl text-green-600 font-bold">CREDIT </h1>
          <h1 className="text-4xl font-bold"> JAMBO</h1>
        </Link>
      </div>

      {/* Right Section: Notifications & Profile */}
      <div className="flex items-center space-x-5">
        {/* Profile */}
        <div className="flex items-center space-x-2">
          {/* avatar */}
          <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-semibold">
            {username ? username.charAt(0).toUpperCase() : "U"}
          </div>
          <span className="text-gray-700 hidden md:inline">{username}</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
