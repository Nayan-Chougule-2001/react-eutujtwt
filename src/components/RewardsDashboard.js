import React, { useEffect, useState } from 'react';

import PropTypes from 'prop-types';

import { fetchTransactions } from '../api/mockApi';

import { calculatePoints } from '../utils/calculatePoints';

// Inline styles

const containerStyle = { padding: '30px', fontFamily: 'Arial, sans-serif' };

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  marginBottom: '30px',
};

const thStyle = {
  backgroundColor: '#f2f2f2ff',
  padding: '10px',
  border: '1px solid #ddd',
};

const tdStyle = {
  padding: '10px',
  border: '1px solid #ddddddff',
  textAlign: 'center',
  backgroundColor: '#d5f1f5ff',
};

const titleStyle = { color: '#2c3e50', marginBottom: '10px' };

const RewardsDashboard = () => {
  const [monthlyRewards, setMonthlyRewards] = useState([]);

  const [totalRewards, setTotalRewards] = useState([]);

  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const monthOrder = {
    January: 0,
    February: 1,
    March: 2,
    April: 3,
    May: 4,
    June: 5,

    July: 6,
    August: 7,
    September: 8,
    October: 9,
    November: 10,
    December: 11,
  };

  useEffect(() => {
    const processData = async () => {
      try {
        const data = await fetchTransactions();

        const monthly = [];

        const totalMap = {};

        const txnList = [];

        data.forEach((customer) => {
          customer.transactions.forEach((txn, index) => {
            const dateObj = new Date(txn.date);

            const year = dateObj.getFullYear();

            const month = dateObj.toLocaleString('default', { month: 'long' });

            const points = calculatePoints(txn.amount);

            // Monthly rewards

            monthly.push({
              customerId: customer.customerId,

              name: customer.name,

              month,

              year,

              points,
            });

            // Total rewards

            totalMap[customer.name] = (totalMap[customer.name] || 0) + points;

            // Transactions

            txnList.push({
              transactionId: `${customer.customerId}-${index + 1}`,

              name: customer.name,

              date: txn.date,

              // product: txn.product,

              amount: txn.amount.toFixed(2),

              points,
            });
          });
        });

        // Sort monthly rewards by year and month

        monthly.sort((a, b) => {
          if (a.year !== b.year) return a.year - b.year;

          return monthOrder[a.month] - monthOrder[b.month];
        });

        // Sort transactions by date

        txnList.sort((a, b) => new Date(a.date) - new Date(b.date));

        setMonthlyRewards(monthly);

        setTotalRewards(
          Object.entries(totalMap).map(([name, points]) => ({ name, points }))
        );

        setTransactions(txnList);

        setLoading(false);
      } catch (err) {
        setError('Failed to load data.');

        setLoading(false);
      }
    };

    processData();
  }, []);

  if (loading) return <div style={containerStyle}>Loading...</div>;

  if (error) return <div style={containerStyle}>{error}</div>;

  return (
    <div style={containerStyle}>
      <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>
        Customer Rewards Dashboard
      </h1>

      {/* Monthly Rewards Table */}

      <h2 style={titleStyle}>User Monthly Rewards</h2>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Customer ID</th>

            <th style={thStyle}>Name</th>

            <th style={thStyle}>Month</th>

            <th style={thStyle}>Year</th>

            <th style={thStyle}>Reward Points</th>
          </tr>
        </thead>

        <tbody>
          {monthlyRewards.map((row, index) => (
            <tr key={index}>
              <td style={tdStyle}>{row.customerId}</td>

              <td style={tdStyle}>{row.name}</td>

              <td style={tdStyle}>{row.month}</td>

              <td style={tdStyle}>{row.year}</td>

              <td style={tdStyle}>{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Total Rewards Table */}

      <h2 style={titleStyle}>Total Rewards</h2>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Customer Name</th>

            <th style={thStyle}>Total Reward Points</th>
          </tr>
        </thead>

        <tbody>
          {totalRewards.map((row, index) => (
            <tr key={index}>
              <td style={tdStyle}>{row.name}</td>

              <td style={tdStyle}>{row.points}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Transactions Table */}

      <h2 style={titleStyle}>Transactions</h2>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Transaction ID</th>

            <th style={thStyle}>Customer Name</th>

            <th style={thStyle}>Purchase Date</th>

            {/* <th style={thStyle}>Product</th> */}

            <th style={thStyle}>Price ($)</th>

            <th style={thStyle}>Reward Points</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((txn, index) => (
            <tr key={index}>
              <td style={tdStyle}>{txn.transactionId}</td>

              <td style={tdStyle}>{txn.name}</td>

              <td style={tdStyle}>{new Date(txn.date).toLocaleDateString()}</td>

              {/* <td style={tdStyle}>{txn.product}</td> */}

              <td style={tdStyle}>{txn.amount}</td>

              <td style={tdStyle}>{txn.points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

RewardsDashboard.propTypes = {};

export default RewardsDashboard;
