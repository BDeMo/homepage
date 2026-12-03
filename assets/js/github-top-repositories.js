async function showTopGitHubRepositories() {
  const list = document.getElementById("github-top-repositories");
  if (!list) return;

  const query = new URLSearchParams({
    q: "user:BDeMo is:public fork:false archived:false stars:>=1",
    sort: "stars",
    order: "desc",
    per_page: "5",
  });

  try {
    const response = await fetch(`https://api.github.com/search/repositories?${query}`);
    if (!response.ok) return;

    const { items } = await response.json();
    if (!items?.length) return;

    const entries = items.map((repository) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = repository.html_url;
      link.textContent = repository.name;
      const stars = repository.stargazers_count;
      item.append(link, ` · ${stars.toLocaleString("en-US")} ${stars === 1 ? "star" : "stars"}`);
      return item;
    });

    list.replaceChildren(...entries);
  } catch {
    // Keep the link to GitHub available if the API cannot be reached.
  }
}

showTopGitHubRepositories();
