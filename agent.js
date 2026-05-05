function runAgent() {
  const output = "Generated result";

  const score = Math.floor(Math.random() * 101);

  return {
    output,
    score
  };
}

module.exports = { runAgent };