import React, { useState } from 'react';
import { getTransactions } from '../stellar.jsx';
import './TransactionHistory.css';

function TransactionHistory({ publicKey }) {
  var [txs, setTxs] = useState([]);
  var [loading, setLoading] = useState(false);
  var [error, setError] = useState('');
  var [loaded, setLoaded] = useState(false);

  async function handleLoad() {
    if (!publicKey) {
      setError('Connect your wallet first.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      var records = await getTransactions(publicKey);
      setTxs(records);
      setLoaded(true);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('Account not found');
      } else {
        setError('Failed to load transactions.');
      }
      console.log(err);
    }

    setLoading(false);
  }

  return (
    <div>
      <h3>Recent Transactions</h3>

      <button onClick={handleLoad} disabled={loading}>
        {loading ? 'Loading...' : 'Load Transactions'}
      </button>

      {error && <p className="tx-error">{error}</p>}

      {loaded && txs.length === 0 && (
        <p className="tx-empty">No transactions found.</p>
      )}

      {txs.length > 0 && (
        <table className="tx-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Hash</th>
              <th>Date</th>
              <th>Ops</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {txs.map(function (tx, i) {
              var shortHash = tx.hash.slice(0, 14) + '...';
              var date = new Date(tx.created_at).toLocaleString();
              var explorerLink = 'https://stellar.expert/explorer/testnet/tx/' + tx.hash;

              return (
                <tr key={tx.hash}>
                  <td>{i + 1}</td>
                  <td>
                    <a href={explorerLink} target="_blank" rel="noreferrer">
                      {shortHash}
                    </a>
                  </td>
                  <td>{date}</td>
                  <td>{tx.operation_count}</td>
                  <td className={tx.successful ? 'success-cell' : 'fail-cell'}>
                    {tx.successful ? 'OK' : 'Failed'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default TransactionHistory;
