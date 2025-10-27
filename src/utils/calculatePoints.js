export const calculatePoints = (amount) => {
  let points = 0;

  if (amount > 100) {
    points += 2 * (amount - 100); // 2 points for every $1 over 100

    points += 50; // 1 point for every $1 between 50 and 100
  } else if (amount > 50) {
    points += amount - 50; // 1 point for every $1 over 50
  }

  return points;
};
