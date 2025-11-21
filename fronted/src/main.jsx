import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from "./component/Home/Home.jsx";
import Signup from "./component/signup/Signup.jsx";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import About from "./component/about/About.jsx";
import Product from "./component/product/Product.jsx";
import P from "./component/price/P.jsx";


createRoot(document.getElementById("root")).render(
  <BrowserRouter>
   <Navbar/>
      <Routes>
       
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup/>}> </Route>
        <Route path="/about" element={<About/>}></Route>
        <Route path="/product"element ={<Product/>}  >   </Route>
        <Route path="/price" element={<P/>}> </Route>
      </Routes>
      <Footer/>
    </BrowserRouter>
);
