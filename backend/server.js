const express = require("express");
const path = require("path");
const { assessCustomer } = require("./src/scoring");

const app = express();
const PORT = process.env.PORT || 8090;

const dataPath = path.join(__dirname, "..", "data", "sample-customers.json");
const customers = require(dataPath);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "datadog-tam-observability-adoption-poc" });
});

app.get("/customers", (_req, res) => {
  const lite = customers.map((c) => ({ id: c.id, name: c.name, segment: c.segment }));
  res.json(lite);
});

app.get("/assessment/:id", (req, res) => {
  const customer = customers.find((c) => c.id === req.params.id);
  if (!customer) {
    return res.status(404).json({ error: "Customer not found" });
  }

  const assessment = assessCustomer(customer);
  return res.json({ customer, assessment });
});

app.listen(PORT, () => {
  console.log(`TAM adoption API listening on port ${PORT}`);
});