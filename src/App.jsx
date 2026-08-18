import { useState } from "react";
import "./App.css";

function App() {
  const [account, setAccount] = useState("");
  const [poolBalance, setPoolBalance] = useState(0);
  const [depositAmt, setDepositAmt] = useState("");
  const [loanAmt, setLoanAmt] = useState("");
  const [myLoan, setMyLoan] = useState(0);
  const [status, setStatus] = useState("Ready");
  const [activeTab, setActiveTab] = useState("dashboard");

  function connectDemoWallet() {
    setAccount("0x7A3F...91C2");
    setStatus("Wallet connected");
  }

  function handleDeposit() {
    if (!depositAmt || Number(depositAmt) <= 0) {
      setStatus("Enter a valid deposit amount");
      return;
    }

    setPoolBalance(
      Number((poolBalance + Number(depositAmt)).toFixed(4))
    );

    setDepositAmt("");
    setStatus("Deposit completed successfully");
  }

  function handleLoan() {
    if (!loanAmt || Number(loanAmt) <= 0) {
      setStatus("Enter a valid loan amount");
      return;
    }

    if (Number(loanAmt) > poolBalance) {
      setStatus("Insufficient pool liquidity");
      return;
    }

    setPoolBalance(
      Number((poolBalance - Number(loanAmt)).toFixed(4))
    );

    setMyLoan(
      Number((myLoan + Number(loanAmt)).toFixed(4))
    );

    setLoanAmt("");
    setStatus("Loan issued successfully");
  }

  function handleRepay() {
    if (myLoan <= 0) {
      setStatus("No active loan to repay");
      return;
    }

    setPoolBalance(
      Number((poolBalance + myLoan).toFixed(4))
    );

    setMyLoan(0);
    setStatus("Loan repaid successfully");
  }

  function refreshBalance() {
    setStatus("Pool balance refreshed");
  }

  return (
    <div className="app">

      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">L</div>
          <div>
            <h2>LendChain</h2>
            <span>Decentralized Lending</span>
          </div>
        </div>

        <nav>
          <button
            className={activeTab === "dashboard" ? "nav-active" : ""}
            onClick={() => setActiveTab("dashboard")}
          >
            Dashboard
          </button>

          <button
            className={activeTab === "lend" ? "nav-active" : ""}
            onClick={() => setActiveTab("lend")}
          >
            Lend
          </button>

          <button
            className={activeTab === "borrow" ? "nav-active" : ""}
            onClick={() => setActiveTab("borrow")}
          >
            Borrow
          </button>
        </nav>

        <button
          className="wallet-button"
          onClick={connectDemoWallet}
        >
          <span className="wallet-dot"></span>
          {account ? account : "Connect Wallet"}
        </button>
      </header>

      <main className="container">

        <section className="hero">
          <div>
            <div className="network-badge">
              <span></span>
              Remix VM · Demo Network
            </div>

            <h1>
              Decentralized
              <br />
              <span>Lending Platform</span>
            </h1>

            <p>
              Lend your assets, borrow when you need them,
              and manage everything through a transparent
              blockchain-powered lending protocol.
            </p>
          </div>

          <div className="hero-card">
            <div className="hero-card-top">
              <span>Total Pool Liquidity</span>
              <span className="live">LIVE</span>
            </div>

            <div className="hero-balance">
              {poolBalance.toFixed(4)}
              <small> ETH</small>
            </div>

            <div className="hero-card-bottom">
              <span>Protocol Status</span>
              <strong>Operational</strong>
            </div>
          </div>
        </section>

        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon">◈</div>
            <div>
              <span>Total Liquidity</span>
              <h3>{poolBalance.toFixed(4)} ETH</h3>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">↗</div>
            <div>
              <span>Available to Borrow</span>
              <h3>{poolBalance.toFixed(4)} ETH</h3>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">◇</div>
            <div>
              <span>Your Active Loan</span>
              <h3>{myLoan.toFixed(4)} ETH</h3>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">✓</div>
            <div>
              <span>Protocol Status</span>
              <h3 className="success-text">Healthy</h3>
            </div>
          </div>

        </section>

        <div className="section-heading">
          <div>
            <span className="eyebrow">PROTOCOL</span>
            <h2>Manage your assets</h2>
          </div>

          <button
            className="refresh-button"
            onClick={refreshBalance}
          >
            ↻ Refresh
          </button>
        </div>

        <section className="action-grid">

          <div className="action-card">

            <div className="card-header">
              <div className="card-title">
                <div className="circle-icon lend-icon">↓</div>
                <div>
                  <h3>Supply Liquidity</h3>
                  <p>Deposit ETH into the lending pool</p>
                </div>
              </div>

              <span className="card-tag">LENDER</span>
            </div>

            <div className="input-label">
              Amount to deposit
            </div>

            <div className="amount-input">
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={depositAmt}
                onChange={(e) =>
                  setDepositAmt(e.target.value)
                }
              />

              <span>ETH</span>
            </div>

            <div className="quick-buttons">
              <button onClick={() => setDepositAmt("0.1")}>
                0.1 ETH
              </button>

              <button onClick={() => setDepositAmt("0.5")}>
                0.5 ETH
              </button>

              <button onClick={() => setDepositAmt("1")}>
                1 ETH
              </button>
            </div>

            <button
              className="primary-button"
              onClick={handleDeposit}
            >
              Deposit ETH
              <span>→</span>
            </button>

            <div className="card-info">
              <span>Pool balance</span>
              <strong>{poolBalance.toFixed(4)} ETH</strong>
            </div>

          </div>

          <div className="action-card">

            <div className="card-header">
              <div className="card-title">
                <div className="circle-icon borrow-icon">↑</div>
                <div>
                  <h3>Borrow Assets</h3>
                  <p>Request ETH from available liquidity</p>
                </div>
              </div>

              <span className="card-tag borrow-tag">
                BORROWER
              </span>
            </div>

            <div className="input-label">
              Amount to borrow
            </div>

            <div className="amount-input">
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={loanAmt}
                onChange={(e) =>
                  setLoanAmt(e.target.value)
                }
              />

              <span>ETH</span>
            </div>

            <div className="quick-buttons">
              <button onClick={() => setLoanAmt("0.1")}>
                0.1 ETH
              </button>

              <button onClick={() => setLoanAmt("0.25")}>
                0.25 ETH
              </button>

              <button onClick={() => setLoanAmt("0.5")}>
                0.5 ETH
              </button>
            </div>

            <button
              className="secondary-button"
              onClick={handleLoan}
            >
              Request Loan
              <span>→</span>
            </button>

            <div className="card-info">
              <span>Available liquidity</span>
              <strong>{poolBalance.toFixed(4)} ETH</strong>
            </div>

          </div>

        </section>

        <section className="loan-section">

          <div className="loan-header">
            <div>
              <span className="eyebrow">YOUR POSITION</span>
              <h2>Active Loan</h2>
            </div>

            <div className="loan-status">
              <span></span>
              {myLoan > 0 ? "Active" : "No Active Loan"}
            </div>
          </div>

          <div className="loan-content">

            <div className="loan-amount">
              <span>Outstanding Balance</span>
              <h2>
                {myLoan.toFixed(4)}
                <small> ETH</small>
              </h2>
            </div>

            <div className="loan-details">
              <div>
                <span>Loan Type</span>
                <strong>Flexible</strong>
              </div>

              <div>
                <span>Network</span>
                <strong>Remix VM</strong>
              </div>

              <div>
                <span>Protocol</span>
                <strong>LendChain</strong>
              </div>
            </div>

            <button
              className="repay-button"
              onClick={handleRepay}
            >
              Repay Full Loan
            </button>

          </div>

        </section>

        <section className="how-section">

          <div className="section-heading centered">
            <div>
              <span className="eyebrow">HOW IT WORKS</span>
              <h2>Powered by smart contracts</h2>
            </div>
          </div>

          <div className="steps">

            <div className="step">
              <div className="step-number">01</div>
              <h3>Connect Wallet</h3>
              <p>
                Connect your blockchain wallet to
                interact with the lending protocol.
              </p>
            </div>

            <div className="step-line"></div>

            <div className="step">
              <div className="step-number">02</div>
              <h3>Supply or Borrow</h3>
              <p>
                Deposit liquidity or request a loan
                from the available pool.
              </p>
            </div>

            <div className="step-line"></div>

            <div className="step">
              <div className="step-number">03</div>
              <h3>Manage Position</h3>
              <p>
                Monitor your position and repay
                outstanding loans directly.
              </p>
            </div>

          </div>

        </section>

      </main>

      <footer>
        <div>
          <strong>LendChain</strong>
          <span>Decentralized Lending Platform</span>
        </div>

        <div className="footer-status">
          <span></span>
          Smart Contract Connected
        </div>
      </footer>

      <div className="toast">
        <span className="toast-dot"></span>
        {status}
      </div>

    </div>
  );
}

export default App;
