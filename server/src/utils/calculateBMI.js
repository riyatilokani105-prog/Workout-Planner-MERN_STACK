const calculateBMI = (height, weight) => {
  if (!height || !weight) return 0;

  const meter = height / 100;

  return Number((weight / (meter * meter)).toFixed(2));
};

module.exports = calculateBMI;