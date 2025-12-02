import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Home = ({ data, fetchData }) => {

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/users/${id}`);
    fetchData(); 
  };

  return (
    <div className="page">
      <div className="card">
        <h2>User List</h2>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>

                  <td>
                    <Link to={`/edit/${item.id}`}>
                      <button className="btn btn-edit">Edit</button>
                    </Link>
                    <button 
                      className="btn btn-delete"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
};

export default Home;
