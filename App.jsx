import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Axios-Project/Pages/Home/Index';
import Create from './Axios-Project/Pages/Create/Index';
import Edit from './Axios-Project/Edit/Index';
import axios from 'axios';
import './Axios-Project/styles/styles.scss';

const App = () => {
  const [data, setData] = useState([]);

  async function fetchData() {
    try {
      const res = await axios.get("http://localhost:3000/users");
      setData(res.data);
    } catch (error) {
      console.error("API Error:", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <BrowserRouter>
      <nav>
        <h1>Axios Project</h1>
        <Link to="/create"><button>Create</button></Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home data={data} fetchData={fetchData} />} />
        <Route path="/create" element={<Create fetchData={fetchData} />} />
        <Route path="/edit/:id" element={<Edit fetchData={fetchData} />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
