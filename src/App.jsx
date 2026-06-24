import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './component/Navbar';
import Categorysection from './component/Categorysection';
import Cart from './component/Cart';

import Men1 from "./assets/Pages/Men1";
import Women1 from "./assets/Pages/Women1";
import Kids1 from "./assets/Pages/Kids1";

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Categorysection />} />
        <Route path="/mens" element={<Men1 />} />
        <Route path="/womens" element={<Women1 />} />
        <Route path="/kids" element={<Kids1 />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;