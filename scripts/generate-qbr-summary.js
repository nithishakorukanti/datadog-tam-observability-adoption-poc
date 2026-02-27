const path = require("path");
const { assessCustomer } = require(path.join(__dirname, "..", "backend", "src", "scoring"));
const customers = require(path.join(__dirname, "..", "data", "sample-customers.json"));

for (const customer of customers) {
  const assessment = assessCustomer(customer);

  console.log(`\n=== ${customer.name} (${customer.segment}) ===`);
  console.log(`Adoption Score: ${assessment.score} | Maturity: ${assessment.maturity}`);
  console.log("Top Recommendations:");
  assessment.recommendations.slice(0, 3).forEach((r, idx) => {
    console.log(`${idx + 1}. ${r}`);
  });
}