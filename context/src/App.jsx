import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Product from "./Product";
import Cart from "./Cart";
import Sign from "./Sign";
import Login from "./Login";
import Header from "./Header";

const App = () => {
  const token = localStorage.getItem("token");
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={token ? <Product /> : <Login />} />
        <Route path="/cart" element={token ? <Cart /> : <Login />} />
        <Route path="/sign" element={<Sign />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
