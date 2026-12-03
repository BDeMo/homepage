const linkedProjects = [
  "NUS-HPC-AI-Lab/SpeeD",
  "NUS-HPC-AI-Lab/R-MeeTo",
  "YinhanHe123/IAPO",
  "VAST-UVA/dLLM_Reason",
];

async function getGitHubData(path) {
  const response = await fetch(`https://api.github.com${path}`);
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
  return response.json();
}

async function getPublicRepositories() {
  const repositories = [];
  for (let page = 1; ; page += 1) {
    const batch = await getGitHubData(`/users/BDeMo/repos?type=owner&per_page=100&page=${page}`);
    repositories.push(...batch);
    if (batch.length < 100) return repositories;
  }
}

async function renderGitHubStats() {
  const list = document.getElementById("github-project-directory");
  const badge = document.getElementById("github-total-stars");
  if (!list && !badge) return;

  try {
    const repositories = await Promise.all([
      getPublicRepositories(),
      ...linkedProjects.map((name) => getGitHubData(`/repos/${name}`).catch(() => null)),
    ]);
    const publicProjects = repositories.flat().filter(
      (repo) => repo && !repo.private,
    );
    const uniqueProjects = [...new Map(publicProjects.map((repo) => [repo.id, repo])).values()];
    if (badge && repositories.every((repo) => repo !== null)) {
      const total = uniqueProjects.reduce((sum, repo) => sum + repo.stargazers_count, 0);
      const label = `${total.toLocaleString("en-US")} stars`;
      badge.alt = `GitHub: ${label}`;
      badge.src = `https://img.shields.io/badge/GitHub-${encodeURIComponent(label)}-409ba5?logo=github`;
    }
    if (!list) return;

    uniqueProjects.sort((a, b) => a.name.localeCompare(b.name) ||
      a.full_name.localeCompare(b.full_name));

    const items = uniqueProjects.map((repo) => {
      const item = document.createElement("section");
      const title = document.createElement("h2");
      const link = document.createElement("a");
      link.href = repo.html_url;
      link.textContent = repo.name;
      const stars = document.createElement("img");
      const count = repo.stargazers_count.toLocaleString("en-US");
      stars.src = `https://img.shields.io/badge/stars-${encodeURIComponent(count)}-409ba5?logo=github`;
      stars.alt = `${count} GitHub stars`;
      stars.loading = "lazy";
      title.append(link, " ", stars);
      item.append(title);

      const description = document.createElement("p");
      if (repo.description?.trim()) {
        description.textContent = repo.description;
      } else {
        const repoLink = document.createElement("a");
        repoLink.href = repo.html_url;
        repoLink.textContent = "Project details on GitHub";
        description.append(repoLink);
      }
      item.append(description);
      return item;
    });
    if (items.length) list.replaceChildren(...items);
  } catch {
    // Keep the project links usable if GitHub is unavailable.
  }
}

renderGitHubStats();
