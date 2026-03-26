import React, { useState } from 'react';
import WalletSection from './components/WalletSection.jsx';
import SendSection from './components/SendSection.jsx';
import TransactionHistory from './components/TransactionHistory.jsx';
import './App.css';

function App() {
  const [publicKey, setPublicKey] = useState(null);
  const [balance, setBalance] = useState(null);

  return (
    <div className="app-container">
      <h2>Stellar Testnet Wallet</h2>

      <WalletSection
        publicKey={publicKey}
        setPublicKey={setPublicKey}
        balance={balance}
        setBalance={setBalance}
      />

      <hr />

      <SendSection
        publicKey={publicKey}
        onSuccess={() => {
         
        }}
        refreshBalance={setBalance}
      />

      <hr />

      <TransactionHistory publicKey={publicKey} />
    </div>
  );
}

export default App;
