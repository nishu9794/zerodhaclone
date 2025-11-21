import React from "react";
import { Route, Routes } from "react-router-dom";



import Summary from "./Summary";
import Order from "./Order";
import Holding from "./Holding";
import Positions from "./Positions";
import Fund from "./Fund";
import WatchList from "./WatchList";



const Dashboard = () => {
  return (
    <div className="dashboard-container">
      
        <WatchList />
      
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path="/order" element={<Order />} />
          <Route path="/holding" element={<Holding/>} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/fund" element={<Fund/>} />
          
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;