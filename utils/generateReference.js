exports.generateAccountNumber = () =>
  Math.floor(1000000000 + Math.random() * 9000000000).toString();

exports.generateReference = () =>
  "TX-" + Date.now();