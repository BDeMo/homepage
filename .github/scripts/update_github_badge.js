const { writeFileSync } = require("node:fs");
const { getGitHubStats } = require("../../assets/js/most-starred-projects.js");

async function updateBadge() {
  const { total, uniqueProjects } = await getGitHubStats(process.env.GITHUB_TOKEN);
  const badge = {
    schemaVersion: 1,
    label: "GitHub stars",
    message: total.toLocaleString("en-US"),
    color: "409ba5",
    checkedAt: new Date().toISOString().slice(0, 10),
  };
  writeFileSync("_data/github_badge.json", JSON.stringify(badge, null, 2) + "\n");
  console.log(`${total} stars across ${uniqueProjects.length} public projects`);
}

updateBadge().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
