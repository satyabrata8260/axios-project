import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const Edit = ({ fetchData }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get(`http://localhost:3000/users/${id}`)
      .then((res) => {
        setName(res.data.name);
        setEmail(res.data.email);
      });
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.put(`http://localhost:3000/users/${id}`, { name, email });
      fetchData();
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Edit User</h2>

        <form onSubmit={handleUpdate}>
          <div>
            <label>Name:</label><br />
            <input
              type="text"
              placeholder="Update name"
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
              placeholder="Update email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <br />

          <button className="btn btn-submit" type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update User"}
          </button>
        </form>

      </div>
    </div>
  );
};

export default Edit;
