import React from "react";

function Price() {
  return (
    <div className="container  mt-5"> 
    <div className=" row">
      <div className="container col-md-6 col-sm-12">
        <h2 className="fs-3 fw-bold"> Unbeatable pricing </h2>
        <span>
          We pioneered the concept of discount broking and price transparency in
          India. Flat fees and no hidden charges{" "}
        </span>
      </div>

      <div className="container col-md-6 col-sm-12 p-4">
        <div className="p-3">
          <img
            src="\images\pricing0.svg"
            alt="img"
            className="w-2"
            style={{ width: 140 }}
          />
          <img
            src="\images\pricing0.svg"
            alt="img"
            className="w-2"
            style={{ width: 140 }}
          />

          <img
            src="\images\intradayTrades.svg"
            alt="img"
            className="w-2"
            style={{ width: 140 }}
          />
        </div>
      </div>
       </div>
    </div>
  );
}

export default Price;
