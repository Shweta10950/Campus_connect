// src/components/DocumentUpload.js
import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const DocumentUpload = () => {
  const { user } = useContext(AuthContext);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [message, setMessage] = useState("");

  const fetchDocuments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/documents", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setDocuments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return setMessage("Please select a file!");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("file", file);

    try {
      await axios.post("http://localhost:5000/api/documents/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setTitle("");
      setFile(null);
      setMessage("Uploaded successfully!");
      fetchDocuments();
    } catch (err) {
      console.error(err);
      setMessage("Upload failed.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this document?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/documents/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchDocuments();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <form onSubmit={handleUpload} className="mb-4">
        <input
          type="text"
          placeholder="Document Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 mr-2 rounded"
        />
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-2 mr-2 rounded"
        />
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          Upload
        </button>
      </form>
      {message && <p className="mb-4 text-red-500">{message}</p>}

      <h3 className="font-bold mb-2">Uploaded Documents:</h3>
      <ul>
        {documents.map((doc) => (
          <li key={doc._id} className="mb-2 flex justify-between items-center bg-gray-100 p-2 rounded">
            <span>{doc.title}</span>
            <div>
              <a
                href={`http://localhost:5000/${doc.filePath}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 mr-2"
              >
                Download
              </a>
              {doc.user._id === user?.id && (
                <button
                  onClick={() => handleDelete(doc._id)}
                  className="text-red-600 hover:text-red-800"
                >
                  Delete
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DocumentUpload;
