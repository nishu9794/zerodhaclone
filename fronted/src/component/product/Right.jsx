import React from "react";

function Right() {
  return (
    <div className="contanir">
      <div className="row">
        <div className="col-md-6 col-sm-12">
          <h2 className="text-center mt-5 mb-5">Console</h2>

          <p className="text-center mt-5 mb-5 fs-4 p-2">
             The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations
          </p>

          <div className="text-center"> 
            <a href="">try de</a>
          </div>
        </div>
        <div className="col-md-6 col-sm-12">
          <img src="\images\console.png" alt="" />
        </div>



         <div className="col-md-6 col-sm-12">
          <h2 className="text-center">Coin </h2>

          <p className="text-center fs-4 mt-5 mb-5 p-2">
 Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices
          </p>

          <div className="text-center">
            <a href="">coin</a>
          </div>
        </div>
        <div className="col-md-6 col-sm-12">
          <img src="\images\coin.png" alt="" />
        </div>
      </div>
    </div>
  );
}

export default Right;
