const express = require("express");
const { runAgent } = require("./agent");
const { checkGate } = require("./gate");
const config = require("./config");

const app = express();
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Server is working");
});

// Run agent with retry logic
app.get("/run", (req, res) => {
  const threshold = config.threshold;     
  const maxRetries = config.maxRetries;     

  let attempt = 1;

  while (attempt <= maxRetries) {

    // Step 1: run agent
    const result = runAgent();

    // Step 2: check gate
    const gateResult = checkGate(result.score, threshold);

    // Step 3: if passed → return immediately
    if (gateResult.passed) {
      return res.json({
        output: result.output,
        score: result.score,
        status: "PASS",
        attempts: attempt
      });
    }

    // Step 4: move to next attempt
    attempt++;
  }

  // Step 5: if all attempts fail → escalate
  res.json({
    status: "ESCALATED",
    message: "Max retries reached",
    attempts: maxRetries
  });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});