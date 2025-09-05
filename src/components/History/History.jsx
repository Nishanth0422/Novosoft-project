
// History.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./history.css";

export default function History() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(10); // change if API provides total pages

  const token =
"eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoiMjgyMDUiLCJtb2JpbGUiOiI3MzU4MjIxMzU0IiwiYXBwX2lkIjoiNjAiLCJtaWQiOiIzNDgiLCJ0b2tlbiI6IjZjZjFhMzNhZDJkOGQyNjFkMWYwNDBiMWIwZGViMjc1IiwiZ3JvdXBJZCI6IjIxMDYxIiwiaXNzIjoiMjgyMDUifQ.ADopz72M1Z-eKpFXJd04RZvLxXHyJ8fFaT4HnzxxQCk"
  const fetchTransactions = async (pageNo) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://dev.expressfintech.in/transaction_history/?service_id=111&page=${pageNo}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (res.data.status) {
        setData(res.data.data || []);
        // If API provides total pages, setTotalPages(res.data.totalPages)
      }
    } catch (err) {
      console.error("Error fetching transactions", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions(page);
  }, [page]);

  // Format ISO date -> "03 Sep, 2025"
  const formatDate = (isoDate) => {
    const d = new Date(isoDate);
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="history-container">
      {/* Header */}
      <div className="history-header">
        <h1>Settlement History</h1>
        <button className="download-btn">Download statement</button>
      </div>

      {/* Search + Filter */}
   <div className="history-search">
  <input type="text" placeholder="Search" />
  <button className="filter-btn">
    <img src="/assets/Images/filter.png" alt="Filter" className="filter-icon" />
  </button>
</div>


      {/* Notice */}
      <div className="history-notice">
  <div className="notice-left">
    <img
      src="/assets/Icons/history.png"
      alt="History Icon"
      className="history-icon"
    />
    <p>
      Today’s total collection will be auto-settled by{" "}
      <span>08:00AM, 23rd Oct’22</span> Tomorrow.
    </p>
  </div>
  <button
    className="settle-btn"
    data-bs-toggle="modal"
    data-bs-target="#settleModal"
  >
    <img
      src="/assets/Icons/history1.png"
      alt="Settle Icon"
      className="settle-icon"
    />
    Settle Now!
  </button>
</div>


      {/* Table */}
      <div className="history-table">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>NAME</th>
                <th>DATE & TIME</th>
                <th>ACCOUNT</th>
                <th>AMOUNT</th>
                <th>STATUS</th>
                <th>DETAILS</th>
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan="6">No Records Found</td>
                </tr>
              ) : (
                data.map((row, i) => (
                  <tr key={i}>
                    <td>Lisa</td> {/* default name */}
                    <td>{formatDate(row.created_date)}</td>
                    <td className="account-cell">
                      <span className="logo-circle blue"></span>
                      From
                    </td>
                    <td className="amount">₹{row.amount}</td>
                    <td>
                      <span className={`status ${row.status.toLowerCase()}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="view-link">View</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      <div className="pagination">
  <button disabled={page === 0} onClick={() => setPage(page - 1)}>
    ‹
  </button>
  {[...Array(totalPages)].map((_, i) => (
    <button
      key={i}
      className={page === i ? "active" : ""}
      onClick={() => setPage(i)}
    >
      {i + 1}
    </button>
  ))}
  <button
    disabled={page === totalPages - 1}
    onClick={() => setPage(page + 1)}
  >
    ›
  </button>
</div>


      {/* ✅ Styled Modal */}
      <div
        className="modal fade"
        id="settleModal"
        tabIndex="-1"
        aria-labelledby="settleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content settle-modal">
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold">Manage QR/POS</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <i className="bi bi-bank2 me-2"></i>
                  <span className="fw-semibold">Today's Total Collection</span>
                </div>
                <span className="fw-bold">₹1,023</span>
              </div>

              <div className="d-flex justify-content-between align-items-center text-success mb-3">
                <div>
                  <i className="bi bi-bank2 me-2"></i>
                  <span className="fw-semibold">Already Settled</span>
                </div>
                
                <span className="fw-bold text-dark">₹100</span>
              </div>

              <hr />

              <div className="settlement-section mb-3">
                <p className="text-uppercase small text-muted">
                  Settlement Calculation
                </p>
                <div className="d-flex justify-content-between">
                  <span className=" text-muted">Amount yet to be settled</span>
                  <span className="fw-semibold">IBRAHIM MOHAMMEDALI</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className=" text-muted">Past pending amount</span>
                  <span className="fw-semibold">092141241127</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span className=" text-muted">Charges</span>
                  <span className="fw-semibold">07, Aug 2024</span>
                </div>
              </div>

              <hr />

              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <i className="bi bi-bank2 me-2"></i>
                  <span className="fw-semibold">Today's Total Collection</span>
                </div>
                <span className="fw-bold">₹1,023</span>
              </div>

              <div className="p-3 rounded bg-light-green d-flex justify-content-between align-items-center">
                <span>
                  Tap <b>‘Settle Now’</b> to instantly get settlements in your
                  bank account. <br />
                  <span className="text-success">Settle Now is Chargeable</span>
                </span>
                <button className="btn btn-success px-4">Settle Now</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
