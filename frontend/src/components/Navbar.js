import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();              // Clear context & localStorage
    navigate("/login");    // Redirect to login page
  };

  return (
    <nav className="bg-blue-500 p-4 text-white flex justify-between">
      <div className="font-bold">Campus Connect</div>
      <div>
        {user ? (
          <button 
            onClick={handleLogout} 
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        ) : (
          <span>Not logged in</span>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
