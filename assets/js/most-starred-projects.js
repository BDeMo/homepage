const linkedProjects = [
  "NUS-HPC-AI-Lab/SpeeD",
  "NUS-HPC-AI-Lab/R-MeeTo",
  "YinhanHe123/IAPO",
  "VAST-UVA/dLLM_Reason",
];

const readmeDescriptions = {
  "BDeMo/awesome-vision-language-model": "A curated research guide to vision-language models, covering architectures, training, reasoning, and evaluation.",
  "BDeMo/distributed-tensorflow": "Examples for running distributed TensorFlow workloads on Kubernetes.",
  "BDeMo/FedFomo": "Training and evaluation code for personalized federated learning that learns which other clients' models are useful to each participant.",
  "BDeMo/Gated-Context-Memory-Pub": "Experiment code for query-aware context compression and for detecting when a compressed context may be insufficient.",
  "BDeMo/gumshoe": "An application profiler that attributes resource use to call stacks and visualizes it in interactive flame graphs.",
  "BDeMo/halo-theme-icarus": "An adaptation of the Icarus blogging theme for the Halo publishing platform.",
  "BDeMo/HW_2022ML": "Code for 2022 machine-learning coursework, including model experiments, dimensionality reduction, and result visualization.",
  "BDeMo/IMP-code": "Experiment code for diagnosing long-context behavior and comparing context selection and compression methods.",
  "BDeMo/InventoryHut": "A starter repository with no implementation or project details published yet.",
  "BDeMo/MyUtils-Java": "A personal collection of reusable Java utilities.",
  "BDeMo/MyUtils-NodeJs": "A personal collection of reusable Node.js utilities.",
  "BDeMo/networkHelper": "Python utilities for remote connections, including multithreaded connection handling and a shared communication protocol.",
  "BDeMo/Non-IID-Dataset-Generator-Dirichlet": "Generates uneven client data partitions for federated-learning experiments using a Dirichlet distribution.",
  "BDeMo/openvpn-1": "A collection of OpenVPN software versions and related download information.",
  "BDeMo/PI": "A Sichuan University student project exploring speech transcription and text classification with Baidu tools.",
  "BDeMo/SamGTO": "Trains and inspects strategies for a simplified heads-up limit Texas Hold'em game using counterfactual regret minimization.",
  "BDeMo/shadowsocks": "A legacy Shadowsocks fork whose README records the removal of the original content.",
  "BDeMo/supervised_pretraining_GN_WS": "Experimental code for supervised pretraining on molecular data using group normalization and weight standardization.",
  "YinhanHe123/IAPO": "Implements information-aware reinforcement learning to improve the token efficiency of language-model reasoning.",
};

async function getGitHubData(path) {
  const response = await fetch(`https://api.github.com${path}`, { cache: "no-cache" });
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
    if (!list || repositories.some((repo) => repo === null)) return;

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
      const summary = repo.description?.trim() || readmeDescriptions[repo.full_name];
      if (summary) {
        description.textContent = summary;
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

async function refreshScholarBadge() {
  const badge = document.getElementById("scholar-citations");
  if (!badge) return;

  try {
    const response = await fetch(
      "https://raw.githubusercontent.com/BDeMo/homepage/master/_data/scholar_badge.json",
      { cache: "no-cache" },
    );
    if (!response.ok) return;
    const { message, checkedAt } = await response.json();
    if (typeof message !== "string" || !/^\d[\d,]*$/.test(message)) return;
    const label = `${message} citations`;
    badge.src = `https://img.shields.io/badge/Google%20Scholar-${encodeURIComponent(label)}-4285F4?logo=googlescholar&logoColor=white`;
    badge.alt = `Google Scholar: ${label}`;
    if (checkedAt) badge.title = `Last verified ${checkedAt} (UTC)`;
  } catch {
    // Keep the count included in the published page.
  }
}

refreshScholarBadge();
