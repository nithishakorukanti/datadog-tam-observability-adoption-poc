function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function scoreBand(score) {
  if (score >= 80) return "Advanced";
  if (score >= 60) return "Growth";
  return "Foundational";
}

function assessCustomer(customer) {
  const coverage = customer.telemetryCoverage * 0.3;
  const alertQuality = customer.alertSignalQuality * 0.25;
  const cloudIntegration = customer.cloudIntegrationDepth * 0.2;
  const cicd = customer.cicdMonitoringCoverage * 0.15;
  const reporting = customer.qbrReadiness * 0.1;

  const total = clamp(Math.round(coverage + alertQuality + cloudIntegration + cicd + reporting), 0, 100);
  const maturity = scoreBand(total);

  const recommendations = [];

  if (customer.telemetryCoverage < 75) {
    recommendations.push("Expand infrastructure and application telemetry coverage for top business-critical services.");
  }
  if (customer.alertSignalQuality < 70) {
    recommendations.push("Tune noisy monitors and map alert ownership to service teams with escalation policies.");
  }
  if (customer.cloudIntegrationDepth < 70) {
    recommendations.push("Deepen cloud integration across AWS/Azure/GCP accounts to close blind spots.");
  }
  if (customer.cicdMonitoringCoverage < 65) {
    recommendations.push("Add deployment and pipeline observability checks in CI/CD to catch release regressions early.");
  }
  if (customer.qbrReadiness < 70) {
    recommendations.push("Define monthly KPI packs and executive-ready QBR narratives tied to reliability and risk trends.");
  }

  if (!recommendations.length) {
    recommendations.push("Maintain current adoption posture and focus on advanced optimization opportunities.");
  }

  return {
    score: total,
    maturity,
    recommendations,
  };
}

module.exports = {
  assessCustomer,
};