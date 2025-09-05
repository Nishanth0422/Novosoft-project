






// ProfileCards.js
import React from "react";
import "./profile.css";

export default function Profile() {
  const cards = [
    {
      icon: "/assets/Profile/bank.png",
      title: "XXXX 9820",
      subtitle: "ICICI Bank | Chennai",
      desc: "Egmore Branch",
    },
    {
      icon: "/assets/Profile/businessprofile.png",
      title: "Business Profile",
      subtitle: "View and edit your",
      desc: "business details",
    },
    {
      icon: "/assets/Profile/verification.png",
      title: "KYC Verification",
      subtitle: "Unlock exclusive",
      desc: "benefits with KYC",
    },
    {
      icon: "/assets/Profile/orderqr.png",
      title: "Order QR",
      subtitle: "Get paid, manage &",
      desc: "order QRs",
    },
  ];

  const services = [
    { icon: "/assets/Profile/smartspeaker.png", title: "Smart Speaker" },
    { icon: "/assets/Profile/pos.png", title: "POS Machine" },
  ];

  const manage = [
    { icon: "/assets/Profile/paymentsettings.png", title: "Payment Settings" },
    { icon: "/assets/Profile/managestaff.png", title: "Manage Staff" },
    { icon: "/assets/Profile/language.png", title: "Change Language" },
  ];

  return (
    <div className="profile-container">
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
            src="/assets/Profile/profilebanner.png"
            alt="POS Device Illustration"
          />
        </div>
      </div>
  <div className="profile-cards">
  {cards.map((card, i) => (
    <div className="card" key={i}>
      {/* Icon + Arrow in the same row */}
      <div className="icon-row">
        <div className="icon-circle">
          <img src={card.icon} alt="icon" />
        </div>
        <span className="arrow">›</span>
      </div>

      <div className="text">
        <h4>{card.title}</h4>
        <p>{card.subtitle}</p>
        <p>{card.desc}</p>
      </div>
    </div>
  ))}
</div>
  <div className="business-sections">
        <div className="section">
          <h5>BUSINESS SERVICES</h5>
          <div className="section-items">
            {services.map((item, i) => (
              <div className="section-card" key={i}>
                <img src={item.icon} alt={item.title} />
                <p>{item.title}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="section">
          <h5>MANAGE BUSINESS</h5>
          <div className="section-items">
            {manage.map((item, i) => (
              <div className="section-card" key={i}>
                <img src={item.icon} alt={item.title} />
                <p>{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
