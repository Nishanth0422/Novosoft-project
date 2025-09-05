import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  return (
    <div className="container">
      <div className="row">
        <div className="col-lg-12">
          <div className="promo-banner">
            <div className="promo-text">
              <h2>
                Pay <span>₹1/month*</span> for the <span>QPay POS Device</span>
              </h2>
              <p>One device for accepting all modes of payments</p>
              <button>Download App Now!</button>
            </div>

            <div className="promo-image">
              <img
                src="/assets/Images/banner2.png"
                alt="POS Device Illustration"
              />
            </div>
          </div>

          <div className="dashboard-cards">
            <div className="card">
              <h3>1.5k</h3>
              <p>Account Holders</p>
            </div>
            <div className="card">
              <h3>2.1k</h3>
              <p>Transactions</p>
            </div>
            <div className="card">
              <h3>2.3k</h3>
              <p>Settlement</p>
            </div>
            <div className="card">
              <h3>45k</h3>
              <p>QR Orders</p>
            </div>
          </div>
          <div className="profile-qr">
            {/* Profile Section */}
            <div className="profile">
              <div className="profile-heading">
                <h4>Profile</h4>
              </div>
              <div className="profile-content">
                <div className="circular-bar">
                  <CircularProgressbar
                    className="progressbar"
                    value={30}
                    text={`30%`}
                    styles={buildStyles({
                      pathColor: "#2f6d37",
                      textColor: "#2f6d37",
                      trailColor: "#e0e0e0",
                    })}
                  />
                </div>
                <div className="content">
                  <h6>Complete your profile</h6>
                  <ul className="custom-list">
                    <li>Personal KYC</li>
                    <li>Company KYC</li>
                    <li>Onboarding details</li>
                  </ul>
                </div>
              </div>
              <hr />
              <div className="profile-button">
                <button>Next</button>
              </div>
            </div>

            {/* QR Section */}
            <div className="qr">
              <div className="qr-heading">
                <h4>QR</h4>
              </div>
              <div className="qr-content">
                <div className="qr-code">
                  <img src="/assets/Images/barcode.png" alt="QR Code" />
                </div>
                <div className="contentqr">
                  <h6>Order QR</h6>
                  <ul className="custom-list">
                    <li>Receive Payment</li>
                    <li>Order new QRs</li>
                    <li>Download QR</li>
                  </ul>
                </div>
              </div>
              <hr />
              <div className="profile-button">
                <button onClick={() => navigate("/qr")}>View more</button>
              </div>
            </div>
          </div>

          <div className="settlement-total-card">
            {/* Settlement Card */}
            <div className="card">
              <div className="card-header">
                <div className="header-top">
                  <h6>Settlement</h6>
                  <span className="arrow">›</span>
                </div>
                <p>₹1,23,816.19</p>
              </div>

              <div className="card-content">
                <div className="transaction">
                  <div>
                    <h5>Ibrahim</h5>
                    <p>23 Oct, 09:15 AM</p>
                  </div>
                  <span>+₹90</span>
                </div>
                <div className="transaction">
                  <div>
                    <h5>Ibrahim</h5>
                    <p>23 Oct, 09:15 AM</p>
                  </div>
                  <span>+₹90</span>
                </div>
                <div className="transaction">
                  <div>
                    <h5>Ibrahim</h5>
                    <p>23 Oct, 09:15 AM</p>
                  </div>
                  <span>+₹90</span>
                </div>
              </div>

              <div className="card-footer">
                <button onClick={() => navigate("/history")}>Settle Now</button>
              </div>
            </div>

            {/* Total Transactions Card */}
            <div className="card">
              <div className="card-header">
                <div className="header-top">
                  <h6>Total Transactions</h6>
                  <span className="arrow">›</span>
                </div>
                <p>₹1,23,816.19</p>
              </div>

              <div className="card-content">
                <div className="transaction">
                  <div>
                    <h5>Ibrahim</h5>
                    <p>23 Oct, 09:15 AM</p>
                  </div>
                  <span>+₹90</span>
                </div>
                <div className="transaction">
                  <div>
                    <h5>Ibrahim</h5>
                    <p>23 Oct, 09:15 AM</p>
                  </div>
                  <span>+₹90</span>
                </div>
                <div className="transaction">
                  <div>
                    <h5>Ibrahim</h5>
                    <p>23 Oct, 09:15 AM</p>
                  </div>
                  <span>+₹90</span>
                </div>
              </div>

              <div className="card-footer">
                <button>View All</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
