"use client";
import { useBalance } from "@repo/store/balance";
import "./styles.css";

export default function MerchantApp() {
  const balance = useBalance();

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="header-title">
            <div className="header-logo">₹</div>
            Paytm for Business
          </div>
          <div className="header-actions">
            <button className="icon-btn">🔔</button>
            <button className="icon-btn">👤</button>
          </div>
        </div>
      </header>

      {/* Balance Card */}
      <div className="balance-card">
        <div className="balance-label">Available Balance</div>
        <div className="balance-amount">₹{(balance / 100).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
        <div className="balance-actions">
          <button className="btn btn-primary">Withdraw Money</button>
          <button className="btn btn-secondary">Add Money</button>
        </div>
      </div>

      {/* Quick Actions */}
      <section className="quick-actions">
        <h2 className="section-title">Quick Actions</h2>
        <div className="actions-grid">
          <div className="action-card">
            <div className="action-icon">💳</div>
            <div className="action-label">Receive Payment</div>
          </div>
          <div className="action-card">
            <div className="action-icon">📊</div>
            <div className="action-label">Sales Report</div>
          </div>
          <div className="action-card">
            <div className="action-icon">🏪</div>
            <div className="action-label">My Store</div>
          </div>
          <div className="action-card">
            <div className="action-icon">🎁</div>
            <div className="action-label">Offers</div>
          </div>
          <div className="action-card">
            <div className="action-icon">📱</div>
            <div className="action-label">QR Code</div>
          </div>
          <div className="action-card">
            <div className="action-icon">🧾</div>
            <div className="action-label">Invoices</div>
          </div>
        </div>
      </section>

      {/* Transactions */}
      <section className="transactions">
        <h2 className="section-title">Recent Transactions</h2>
        
        <div className="transaction-filters">
          <div className="filter-chip active">All</div>
          <div className="filter-chip">Success</div>
          <div className="filter-chip">Pending</div>
          <div className="filter-chip">Failed</div>
        </div>

        <div className="transaction-list">
          <div className="transaction-item">
            <div className="transaction-info">
              <div className="transaction-title">Payment from Customer</div>
              <div className="transaction-meta">Today, 2:45 PM • UPI</div>
            </div>
            <div className="transaction-amount">
              <div className="amount-value credit">+₹1,250.00</div>
              <span className="transaction-status status-success">Success</span>
            </div>
          </div>

          <div className="transaction-item">
            <div className="transaction-info">
              <div className="transaction-title">Payment from Customer</div>
              <div className="transaction-meta">Today, 1:30 PM • Card</div>
            </div>
            <div className="transaction-amount">
              <div className="amount-value credit">+₹850.50</div>
              <span className="transaction-status status-success">Success</span>
            </div>
          </div>

          <div className="transaction-item">
            <div className="transaction-info">
              <div className="transaction-title">Payment from Customer</div>
              <div className="transaction-meta">Today, 12:15 PM • UPI</div>
            </div>
            <div className="transaction-amount">
              <div className="amount-value credit">+₹2,500.00</div>
              <span className="transaction-status status-pending">Pending</span>
            </div>
          </div>

          <div className="transaction-item">
            <div className="transaction-info">
              <div className="transaction-title">Withdrawal to Bank</div>
              <div className="transaction-meta">Yesterday, 4:20 PM</div>
            </div>
            <div className="transaction-amount">
              <div className="amount-value debit">-₹5,000.00</div>
              <span className="transaction-status status-success">Success</span>
            </div>
          </div>

          <div className="transaction-item">
            <div className="transaction-info">
              <div className="transaction-title">Payment from Customer</div>
              <div className="transaction-meta">Yesterday, 3:10 PM • UPI</div>
            </div>
            <div className="transaction-amount">
              <div className="amount-value credit">+₹675.00</div>
              <span className="transaction-status status-success">Success</span>
            </div>
          </div>

          <div className="transaction-item">
            <div className="transaction-info">
              <div className="transaction-title">Payment from Customer</div>
              <div className="transaction-meta">Yesterday, 11:45 AM • Card</div>
            </div>
            <div className="transaction-amount">
              <div className="amount-value credit">+₹1,840.00</div>
              <span className="transaction-status status-failed">Failed</span>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Action Button */}
      <button className="fab">+</button>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <div className="nav-item active">
          <div className="nav-icon">🏠</div>
          <div className="nav-label">Home</div>
        </div>
        <div className="nav-item">
          <div className="nav-icon">📊</div>
          <div className="nav-label">Reports</div>
        </div>
        <div className="nav-item">
          <div className="nav-icon">💰</div>
          <div className="nav-label">Payments</div>
        </div>
        <div className="nav-item">
          <div className="nav-icon">⚙️</div>
          <div className="nav-label">Settings</div>
        </div>
      </nav>
    </div>
  );
}