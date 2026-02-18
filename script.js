function calculate() {
  const roofArea = parseFloat(document.getElementById("roofArea").value);
  const rainfall = parseFloat(document.getElementById("rainfall").value);
  const efficiency = parseFloat(document.getElementById("efficiency").value);
  const people = parseFloat(document.getElementById("people").value);

  if (!roofArea || !rainfall || !efficiency || !people) {
    alert("Please fill all fields");
    return;
  }

  // Formula:
  // 1 mm rain on 1 m² = 1 liter
  const rawLiters = roofArea * rainfall;
  const collectedLiters = rawLiters * (efficiency / 100);

  // Assume average water need = 50 liters/person/day (basic use)
  const dailyNeed = people * 50;
  const daysCovered = collectedLiters / dailyNeed;

  // Tank size recommendation (round up to nearest 500L)
  const recommendedTank = Math.ceil(collectedLiters / 500) * 500;

  document.getElementById("liters").innerText =
    "Estimated Monthly Harvest: " + Math.round(collectedLiters) + " liters";

  document.getElementById("dailyUse").innerText =
    "Estimated Household Daily Need: " + dailyNeed + " liters/day";

  document.getElementById("daysCovered").innerText =
    "Rainwater could cover about " + Math.floor(daysCovered) + " days of use";

  document.getElementById("tankSize").innerText =
    "Recommended Tank Size: " + recommendedTank + " liters";

  document.getElementById("results").classList.remove("hidden");
}
