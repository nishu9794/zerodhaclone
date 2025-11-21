import React from "react";

function Trust() {
  return (
    <div className="container  mt-10">
      <div className="row">
      <div className="container col-lg-6  col-md-8 col-sm-12">
        <div>
          <h1 className=""> Trust with confidence </h1> <br /> <br />
          <h2> Customer-first always</h2>
          <span>
            {" "}
            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores
            of equity investments, making us India’s largest broker;
            contributing to 15% of daily retail exchange volumes in India.
          </span>
        </div>

        <div>
          {" "}
          <h2>No spam or gimmicks</h2>
          <p>
            {" "}
            No gimmicks, spam, "gamification", or annoying push notifications.
            High quality apps that you use at your pace, the way you like{" "}
          </p>
        </div>
        <div>
          {" "}
          <h2> The Zerodha universe</h2>
          <p>
            {" "}
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>
        </div>
        <div>
          {" "}
          <h2> Do better with money</h2>
          <p>
            {" "}
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>
      </div>
      <div className="container col-lg-6  col-md-4 col-sm-12">
        <img
          src="\images\ecosystem.png"
          alt="img"
          className="w-70 h-auto"
          style={{ width: 500, height: 400 }}
        />
        <a href="" className="text-bold ">
          {" "}
          Explore our products
        </a>{" "}
        <br />
      </div> </div>
    </div>
  );
}

export default Trust;
