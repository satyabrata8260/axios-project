import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Create = ({ fetchData }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:3000/users", { name, email });
      fetchData();
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">

        <h2>Add New User</h2>

        <form onSubmit={handleSubmit}>
          <div>
            <label>Name:</label><br />
            <input
              type="text"
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <br />

          <div>
            <label>Email:</label><br />
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <br />

          <button className="btn btn-submit" type="submit" disabled={loading}>
            {loading ? "Adding..." : "Add User"}
          </button>
        </form>

      </div>
    </div>
  );
};

export default Create;
