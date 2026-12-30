/* DevScope - GitHub Profile Analyzer
 * Uses the public GitHub REST API. No token or private data is requested.
 */
const API = "https://api.github.com";
const form = document.querySelector("#search-form");
const input = document.querySelector("#username");
const button = document.querySelector("#search-button");
const statusBox = document.querySelector("#status");
const results = document.querySelector("#results");

function setStatus(message, isError = false) {
  statusBox.textContent = message;
  statusBox.classList.toggle("error", isError);
}

function formatNumber(value) {
  return new Intl.NumberFormat().format(value ?? 0);
}

function safeText(value, fallback = "Not provided") {
  return value && String(value).trim() ? value : fallback;
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { "Accept": "application/vnd.github+json" }
  });
  if (response.status === 404) throw new Error("That GitHub username was not found.");
  if (response.status === 403 || response.status === 429) {
    throw new Error("GitHub API rate limit reached. Please wait a little and try again.");
  }
  if (!response.ok) throw new Error(`GitHub API request failed (${response.status}).`);
  return response.json();
}

function setProfile(user) {
  const avatar = document.querySelector("#avatar");
  avatar.src = user.avatar_url;
  avatar.alt = `${user.login}'s GitHub avatar`;
  document.querySelector("#name").textContent = safeText(user.name, user.login);
  const handle = document.querySelector("#handle");
  handle.textContent = `@${user.login}`;
  handle.href = user.html_url;
  document.querySelector("#profile-link").href = user.html_url;
  document.querySelector("#bio").textContent = safeText(user.bio, "This developer has not added a public bio.");
  document.querySelector("#location").textContent = user.location ? `⌖ ${user.location}` : "";
  document.querySelector("#company").textContent = user.company ? `▣ ${user.company}` : "";
  const joined = new Date(user.created_at);
  document.querySelector("#joined").textContent = `◷ Joined ${joined.toLocaleDateString(undefined, { month: "short", year: "numeric" })}`;
  document.querySelector("#repos-count").textContent = formatNumber(user.public_repos);
  document.querySelector("#followers-count").textContent = formatNumber(user.followers);
  document.querySelector("#following-count").textContent = formatNumber(user.following);
  document.querySelector("#gists-count").textContent = formatNumber(user.public_gists);
}

function renderLanguages(repos) {
  const counts = {};
  repos.forEach(repo => {
    if (repo.language) counts[repo.language] = (counts[repo.language] || 0) + 1;
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 7);
  const container = document.querySelector("#languages");
  if (!sorted.length) {
    container.innerHTML = '<p class="empty">No primary-language information is available for these repositories.</p>';
    return;
  }
  const total = sorted.reduce((sum, item) => sum + item[1], 0);
  container.innerHTML = sorted.map(([language, count]) => {
    const percent = Math.round(count / total * 100);
    const row = document.createElement("div");
    row.className = "language-row";
    row.innerHTML = `<span></span><div class="language-track"><div class="language-fill"></div></div><span class="language-percent"></span>`;
    row.children[0].textContent = language;
    row.children[1].firstElementChild.style.width = `${percent}%`;
    row.children[2].textContent = `${percent}%`;
    return row.outerHTML;
  }).join("");
}

function renderRepoSummary(repos) {
  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);
  const mostStarred = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count)[0];
  const items = [
    ["Stars across fetched repos", formatNumber(totalStars)],
    ["Forks across fetched repos", formatNumber(totalForks)],
    ["Most-starred project", mostStarred ? `${mostStarred.name} · ★ ${formatNumber(mostStarred.stargazers_count)}` : "None yet"]
  ];
  document.querySelector("#repo-summary").innerHTML = "";
  items.forEach(([label, value]) => {
    const item = document.createElement("div");
    item.className = "summary-item";
    const left = document.createElement("span");
    left.textContent = label;
    const right = document.createElement("strong");
    right.textContent = value;
    item.append(left, right);
    document.querySelector("#repo-summary").append(item);
  });
}

function renderRepositories(repos) {
  const container = document.querySelector("#repositories");
  container.innerHTML = "";
  document.querySelector("#repo-total").textContent = `${repos.length} most recently updated`;
  if (!repos.length) {
    container.innerHTML = '<p class="empty">No public repositories were found.</p>';
    return;
  }
  repos.slice(0, 12).forEach(repo => {
    const card = document.createElement("article");
    card.className = "repo-card";
    const heading = document.createElement("div");
    heading.className = "repo-title";
    const link = document.createElement("a");
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repo.name;
    const visibility = document.createElement("span");
    visibility.className = "muted small";
    visibility.textContent = repo.fork ? "FORK" : "PUBLIC";
    heading.append(link, visibility);
    const desc = document.createElement("p");
    desc.className = "repo-desc";
    desc.textContent = safeText(repo.description, "No description provided.");
    const meta = document.createElement("div");
    meta.className = "repo-meta";
    [[`★ ${formatNumber(repo.stargazers_count)}`], [`⑂ ${formatNumber(repo.forks_count)}`], [repo.language || "No language"]].forEach(([value]) => {
      const span = document.createElement("span");
      span.textContent = value;
      meta.append(span);
    });
    card.append(heading, desc, meta);
    container.append(card);
  });
}

async function analyze(username) {
  const cleanName = username.trim().replace(/^@/, "");
  if (!/^[a-zA-Z0-9-]{1,39}$/.test(cleanName)) {
    setStatus("Enter a valid GitHub username (letters, numbers or hyphens).", true);
    return;
  }
  button.disabled = true;
  button.textContent = "Analyzing…";
  results.classList.add("hidden");
  setStatus("Fetching public profile and repository data…");
  try {
    const user = await fetchJson(`${API}/users/${encodeURIComponent(cleanName)}`);
    const repos = await fetchJson(`${API}/users/${encodeURIComponent(cleanName)}/repos?per_page=100&sort=updated`);
    setProfile(user);
    renderLanguages(repos);
    renderRepoSummary(repos);
    renderRepositories(repos);
    results.classList.remove("hidden");
    setStatus(`Analysis ready for @${user.login}.`);
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    setStatus(error.message || "Something went wrong. Please try again.", true);
  } finally {
    button.disabled = false;
    button.innerHTML = 'Analyze profile <span aria-hidden="true">↗</span>';
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  analyze(input.value);
});

document.querySelectorAll("[data-example]").forEach(example => {
  example.addEventListener("click", () => {
    input.value = example.dataset.example;
    analyze(input.value);
  });
});
