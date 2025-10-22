import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import DocumentUpload from "../components/DocumentUpload";
import Chat from "../components/Chat";

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();             // Clear context & localStorage
    navigate("/login");   // Redirect to login page
  };

  // Redirect unauthenticated users
  if (!user) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Campus Connect</h1>
        <div className="flex items-center space-x-4">
          <span className="font-medium">Hello, {user?.name}</span>
          <button
            onClick={handleLogout}
            className="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      {/* Main content */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
        {/* Document Upload */}
        <div className="bg-white p-4 rounded shadow h-full">
          <h2 className="text-lg font-bold mb-4">Document Upload</h2>
          <DocumentUpload />
        </div>

        {/* Chat Panel */}
        <div className="bg-white p-4 rounded shadow h-full flex flex-col">
          <h2 className="text-lg font-bold mb-4">Chat</h2>
          <div className="flex-1">
            <Chat />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
