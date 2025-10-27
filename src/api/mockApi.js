export const fetchTransactions = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          customerId: 'C001',

          name: 'Alice',

          transactions: [
            { date: '2025-07-15', amount: 120 },

            { date: '2025-08-10', amount: 75 },

            { date: '2025-09-05', amount: 200 },
          ],
        },

        {
          customerId: 'C002',

          name: 'Bob',

          transactions: [
            { date: '2025-07-20', amount: 50 },

            { date: '2025-08-15', amount: 110 },

            { date: '2025-09-10', amount: 90 },
          ],
        },
      ]);
    }, 1000); // Simulate 1 second delay
  });
};
