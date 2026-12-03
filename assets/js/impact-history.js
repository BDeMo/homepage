async function refreshImpactHistory() {
  const table = document.getElementById("impact-history");
  if (!table) return;

  try {
    const response = await fetch("https://raw.githubusercontent.com/BDeMo/homepage/master/_data/impact_history.json");
    if (!response.ok) return;
    const history = await response.json();
    if (!Array.isArray(history) || !history.length) return;

    const rows = history.reverse().map(({ date, stars, citations }) => {
      const row = document.createElement("tr");
      for (const value of [date, stars, citations ?? "—"]) {
        row.insertCell().textContent = value;
      }
      return row;
    });
    table.replaceChildren(...rows);
  } catch {
    // Keep the snapshot rendered by Jekyll if live data is unavailable.
  }
}

refreshImpactHistory();
