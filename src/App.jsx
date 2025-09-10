import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import CartPage from "./pages/CartPage";
import ProductDetails from "./pages/ProductDetails";
import NavBar from "./assets/Components/NavBar";
import Home from "./pages/Home";

import { store } from "./App/Store";
import { Provider } from "react-redux";


const App = () => {
  return (
   
   <Provider store = {store}>
    <BrowserRouter>
    
     <NavBar/>
     
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/product" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
   </Provider>
  );
};

export default App;
