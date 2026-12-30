// Calculations for the scenario calculator. No DOM access, so Node can test it.
(function (exports) {
  const LIMITS = { tam: [50000, 25000000], price: [1, 150] };

  // Assumed shares. They are not estimates; change them for a real product.
  const ADDRESSABLE_SHARE_OF_65_PLUS = 0.08;
  const PRICE_SHARE_OF_HEALTH_SPEND = 0.08;
  const BASELINE_WORKFLOW_HOURS = 420;
  const RAMP_EXPONENT = 1.18;

  const SCENARIOS = {
    base: { tam: 300000, price: 42, tamFactor: 1, priceFactor: 1, penetration: 2.6, activation: 44, retention: 61, automation: 52 },
    growth: { tam: 450000, price: 55, tamFactor: 1.25, priceFactor: 1.15, penetration: 4.4, activation: 56, retention: 70, automation: 68 },
    stress: { tam: 180000, price: 31, tamFactor: 0.7, priceFactor: 0.85, penetration: 1.4, activation: 33, retention: 46, automation: 35 }
  };

  const clamp = (value, [min, max]) => Math.min(Math.max(value, min), max);
  const roundTam = (value) => clamp(Math.round(value / 50000) * 50000, LIMITS.tam);
  const roundPrice = (value) => clamp(Math.round(value), LIMITS.price);

  // World Bank indicators -> the two market inputs.
  function marketAnchor(population, share65Percent, healthSpendPerCapitaUsd) {
    return {
      tam: population * share65Percent / 100 * ADDRESSABLE_SHARE_OF_65_PLUS,
      price: healthSpendPerCapitaUsd / 12 * PRICE_SHARE_OF_HEALTH_SPEND
    };
  }

  function scenarioValues(name, anchor) {
    const s = SCENARIOS[name];
    return {
      tam: anchor ? roundTam(anchor.tam * s.tamFactor) : s.tam,
      price: anchor ? roundPrice(anchor.price * s.priceFactor) : s.price,
      penetration: s.penetration,
      activation: s.activation,
      retention: s.retention,
      automation: s.automation
    };
  }

  function model(state) {
    const year3Users = state.tam * state.penetration / 100;
    const arr = year3Users * state.price * 12;
    const hoursSaved = BASELINE_WORKFLOW_HOURS * state.automation / 100;

    // Hand-picked weights. A way to compare scenarios, not a validated score.
    const riskPenalty = state.retention < 50 ? 18 : state.retention < 60 ? 8 : 0;
    const raw = Math.round(
      34 * Math.min(state.penetration / 4, 1.4) +
      24 * Math.min(state.activation / 44, 1.4) +
      24 * Math.min(state.retention / 61, 1.35) +
      18 * Math.min(state.automation / 65, 1.35) -
      riskPenalty
    );
    const score = clamp(raw, [0, 100]);
    const signal = score >= 78 ? "Scale" : score >= 58 ? "Pilot" : "Hold";

    // Assumed ramp from launch to the year-3 figure.
    const users = Array.from({ length: 36 }, (_, i) =>
      Math.round(year3Users * Math.pow((i + 1) / 36, RAMP_EXPONENT)));

    return { year3Users, arr, hoursSaved, score, signal, users };
  }

  Object.assign(exports, { LIMITS, SCENARIOS, marketAnchor, scenarioValues, model });
})(typeof module !== "undefined" ? module.exports : (window.GrowthModel = {}));
