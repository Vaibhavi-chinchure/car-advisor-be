const cars = require("../data/cars");

function parseBudget(value) {
  if (value === "Any") {
    return { min: 0, max: Infinity };
  }
  if (value === "upTo12") {
    return { min: 0, max: 1200000 };
  }
  if (value === "12to15") {
    return { min: 1200000, max: 1500000 };
  }
  if (value === "15to18") {
    return { min: 1500000, max: 1800000 };
  }
  if (value === "above18") {
    return { min: 1800000, max: Infinity };
  }
  return { min: 0, max: Infinity };
}

function getRecommendations(user) {
  const budgetRange = parseBudget(user.budget);

  return cars
    .map((car) => {
      let score = 0;
      const reasons = [];

      if (car.seating === user.seating) {
        score += 12;
        reasons.push("Seating capacity matches your requirement");
      } else if (car.seating > user.seating) {
        score += 6;
        reasons.push("More cabin space than requested");
      }

      if (user.fuelType === "Any" || car.fuelType === user.fuelType) {
        score += 12;
        reasons.push("Fuel type fits your preference");
      }

      if (user.transmission === "Any" || car.transmission === user.transmission) {
        score += 10;
        reasons.push("Preferred transmission type");
      }

      if (user.bodyType === "Any" || car.bodyType === user.bodyType) {
        score += 10;
        reasons.push("Body style matches your choice");
      }

      if (user.useCase === "Any" || car.useCase === user.useCase) {
        score += 10;
        reasons.push("Designed for your use case");
      }

      if (car.safety >= user.safety) {
        score += 14;
        reasons.push("Safety rating meets your goal");
      }

      if (car.mileage >= user.mileage) {
        score += 10;
        reasons.push("Mileage exceeds your minimum expectation");
      }

      if (car.price >= budgetRange.min && car.price <= budgetRange.max) {
        score += 12;
        reasons.push("Fits within your budget range");
      } else if (budgetRange.max !== Infinity && car.price <= budgetRange.max * 1.1) {
        score += 6;
        reasons.push("Slightly above the selected budget");
      }

      const selectedFeatures = Array.isArray(user.features) ? user.features : [];
      const matchedFeatures = selectedFeatures.filter((feature) =>
        car.features.includes(feature)
      );

      if (matchedFeatures.length > 0) {
        score += Math.min(matchedFeatures.length, 3) * 5;
        reasons.push(`Includes ${matchedFeatures.join(", ")}`);
      }

      return {
        ...car,
        score,
        reasons
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

module.exports = { getRecommendations };
