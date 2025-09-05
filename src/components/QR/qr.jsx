import React, { useState } from "react";
import "./qr.css";
import { FiDownload, FiShare2, FiCopy, FiCheckCircle } from "react-icons/fi";
import { FiChevronDown } from "react-icons/fi";
import { FiChevronRight } from "react-icons/fi";

const Qr = () => {
  const [activeTab, setActiveTab] = useState("active");

  return (
    <div className="qr-wrapper">
      <div className="qr-layout">
        {/* LEFT SIDE - QR DETAILS */}
        <div className="qr-container">
          <div className="QRleft-container">
            <img src="/assets/logo/logo1.png" alt="logo" />
            <p>Pay</p>
          </div>

          <img
            className="qr-code"
            src="/assets/Images/barcode.png"
            alt="QR Code"
          />

          <div className="upi-id">
            <p>
              UPI ID: <span>9876543210@qpay</span>
            </p>
            <FiCopy className="copy-icon" />
          </div>

          <p className="ibrahim">Ibrahim Mohammedali</p>

          <div className="button-group">
            <button className="download-btn">
              <FiDownload /> Download
            </button>
            <button className="share-btn">
              <FiShare2 /> Share
            </button>
          </div>
        </div>

        {/* RIGHT SIDE - QR LIST */}
        <div className="qr-list">
          <div className="qr-tabs">
            <button
              className={activeTab === "active" ? "active" : ""}
              onClick={() => setActiveTab("active")}
            >
              Active QR Codes
            </button>
            <button
              className={activeTab === "requests" ? "active" : ""}
              onClick={() => setActiveTab("requests")}
            >
              QR Code Requests
            </button>
          </div>

          {activeTab === "active" && (
            <>
              {[1, 2, 3, 4].map((item, index) => (
                <React.Fragment key={index}>
                  <div className="qr-item">
                    <img
                      src="/assets/Images/barcode.png"
                      alt="QR"
                      className="qr-infoimg"
                    />
                    <div className="qr-info">
                      <h4>Q201946579</h4>
                      <p>All Marketing Sales-MS1903041155331648980231</p>
                      <span>Terminal {index + 1}</span>
                    </div>
                    <span className="arrow-info">
                      <FiChevronRight />
                    </span>
                  </div>

                  {/* add hr only if not last item */}
                  {index !== 3 && <hr className="qr-divider" />}
                </React.Fragment>
              ))}
            </>
          )}

          {activeTab === "requests" && (
            <>
              {[1, 2].map((req, i) => (
                <div key={i} className="qr-request-item">
                  <div className="qr-request-info">
                    <img src="/assets/Images/barcode.png" alt="QR" />
                    <div>
                      <h4>All Marketing Sales</h4>
                      <p>
                        45, Bharathi Nagar, VOC Port Authority, Tuticorin,
                        628004.
                      </p>
                      <span>Requested on 26.04.2024</span>
                    </div>
                  </div>
                  <div className="qr-request-status">
                    <div className="status-left">
                      <FiCheckCircle className="status-icon" />
                      <span>QR Request Accepted</span>
                    </div>

                    <span className="arrow-info">
                      <FiChevronDown />
                    </span>
                  </div>
                </div>
              ))}
            </>
          )}

          <button className="request-btn">Request more QR Codes</button>
        </div>
      </div>
    </div>
  );
};

export default Qr;
