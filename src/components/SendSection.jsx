import React, { useState } from "react";
import { sendPayment, getBalance } from "../stellar.jsx";
import "./SendSection.css";

function SendSection({ publicKey, refreshBalance }) {
  var [toAddress, setToAddress] = useState("");
  var [amount, setAmount] = useState("");
  var [status, setStatus] = useState(null); 
  var [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!publicKey) {
      setStatus({ type: "error", msg: "Connect your wallet first." });
      return;
    }

    setLoading(true);
    setStatus({ type: "info", msg: "Waiting for wallet approval" });

    try {
      var hash = await sendPayment(publicKey, toAddress, amount);
      setStatus({ type: "success", msg: "Sent! Transctn Hash: " + hash });
      setToAddress("");
      setAmount("");


      var bal = await getBalance(publicKey);
      refreshBalance(bal);
    } catch (err) {
      var msg = err.message || "Transaction failed";


      if (err.response && err.response.data && err.response.data.extras) {
        var codes = err.response.data.extras.result_codes;
        if (codes) {
          msg += " | " + JSON.stringify(codes);
        }
      }

      setStatus({ type: "error", msg: msg });
    }

    setLoading(false);
  }

  return (
    <div>
      <h3>Send XLM</h3>

      <div className="form-group">
        <label>Destination Address</label>
        <input
          type="text"
          placeholder="G..."
          value={toAddress}
          onChange={function (e) {
            setToAddress(e.target.value);
          }}
        />
      </div>

      <div className="form-group">
        <label>Amount (XLM)</label>
        <input
          type="number"
          placeholder="10"
          value={amount}
          onChange={function (e) {
            setAmount(e.target.value);
          }}
        />
      </div>

      <button onClick={handleSend} disabled={loading}>
        {loading ? "Sending..." : "Send XLM"}
      </button>

      {status && <p className={"status-msg " + status.type}>{status.msg}</p>}
    </div>
  );
}

export default SendSection;
