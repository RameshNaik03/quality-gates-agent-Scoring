function checkGate(score, threshold) {
  if (score >= threshold) {
    return {
      passed: true,
      status: "PASS"
    };
  } else {
    return {
      passed: false,
      status: "FAIL"
    };
  }
}

module.exports = { checkGate };