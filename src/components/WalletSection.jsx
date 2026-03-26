import React, { useState } from "react";
import { connectWallet, getBalance } from "../stellar.jsx";
import "./WalletSection.css";

function WalletSection({ publicKey, setPublicKey, balance, setBalance }) {
  var [loading, setLoading] = useState(false);
  var [error, setError] = useState("");

  async function handleConnect() {
    setLoading(true);
    setError("");
    try {
      var key = await connectWallet();
      setPublicKey(key);
      var bal = await getBalance(key);
      setBalance(bal);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  }

  function handleDisconnect() {
    setPublicKey(null);
    setBalance(null);
    setError("");
  }

  async function handleRefreshBalance() {
    if (!publicKey) return;
    try {
      var bal = await getBalance(publicKey);
      setBalance(bal);
    } catch (err) {
      setError("Could not refresh balance");
    }
  }

  return (
    <div>
      <h3>Wallet</h3>

      {!publicKey ? (
        <button onClick={handleConnect} disabled={loading}>
          {loading ? "Connecting..." : "Connect Freighter wallet"}
        </button>
      ) : (
        <button onClick={handleDisconnect} className="disconnect-btn">
          Disconnect
        </button>
      )}

      {error && <p className="error-text">{error}</p>}

      {publicKey && (
        <div className="wallet-info">
          <p className="address-label">
            Address: <span>{publicKey}</span>
          </p>
          <p className="balance-label">
            Balance:{" "}
            <strong>
              {balance !== null ? balance + " XLM" : "loading..."}
            </strong>
            <button onClick={handleRefreshBalance} className="refresh-btn">
              ↻
            </button>
          </p>
        </div>
      )}
    </div>
  );
}

export default WalletSection;
