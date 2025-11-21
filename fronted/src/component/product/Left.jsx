import React from "react";

function Left({}) {
  return (
    <div className="contanir">
      <div className="row">
        <div className="col-md-6 col-sm-12">
          <img src="\images\kite.png" alt="" />
        </div>
        <div className="col-md-6 mb-5">
          <h2 className="text-center mt-5 mb-5">Kite </h2>

          <p className="text-center mt-5 mb-5 fs-4 p-2">
            Our ultra-fast flagship trading platform with streaming market data,
            advanced charts, an elegant UI, and more. Enjoy the Kite experience
            seamlessly on your Android and iOS devices.
          </p>

          <div className="text-center">
            <a href="">try demo</a>
          </div>



          
        </div>
          <div className="col-md-6 col-sm-12">
          <img src="\images\varsity.png" alt="" />
        </div>
        <div className="col-md-6 col-sm-12">
          <h2 className="text-center mt-5 mb-5"> Varsity mobile</h2>

          <p className="text-center mt-5 mb-5 fs-4 p-1">
           An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.
          </p>

          <div className="text-center">
            <a href="">try notjing</a>
          </div>
          </div>
      </div>
    </div>
  );
}

export default Left;
