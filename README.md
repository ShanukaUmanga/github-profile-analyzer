<p align="center">
  <img src="assets/readme-banner.svg" alt="DevScope — GitHub Profile Analyzer" width="100%">
</p>

<h1 align="center">DevScope — GitHub Profile Analyzer</h1>

<p align="center">
  Explore public GitHub profiles, repositories and programming-language insights in one clean dashboard.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-35d8cf?style=for-the-badge" alt="Version 1.0.0">
  <img src="https://img.shields.io/badge/license-MIT-9be7c4?style=for-the-badge" alt="MIT License">
  <img src="https://img.shields.io/badge/JavaScript-Vanilla-f4df75?style=for-the-badge" alt="Vanilla JavaScript">
  <img src="https://img.shields.io/badge/status-Open%20Source-52b9d2?style=for-the-badge" alt="Open Source">
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#data-and-privacy">Data & privacy</a> ·
  <a href="#contributing">Contributing</a>
</p>

---

## Overview

DevScope is a lightweight, responsive dashboard that uses the public GitHub REST API to present useful information about a GitHub developer. Enter a username to inspect public profile details, repository statistics and the primary languages reported by public repositories.

## Features

- **Profile overview** — avatar, display name, bio, location and public profile link.
- **Account statistics** — public repositories, followers, following and public gists.
- **Language overview** — a simple breakdown of primary repository languages.
- **Repository highlights** — stars, forks and the most-starred fetched repository.
- **Repository cards** — links to public projects, descriptions and metadata.
- **Responsive interface** — desktop, tablet and mobile layouts.
- **Accessible feedback** — status messages and reduced-motion support.

## Quick start

No build tools or package installation are required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Enter a public GitHub username.
4. Select **Analyze profile**.

For local hosting, you can use the VS Code Live Server extension or any static web server.

## Project structure

```text
github-profile-analyzer/
├── assets/
│   ├── avatar-placeholder.svg
│   ├── favicon.svg
│   └── readme-banner.svg
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── index.html
├── LICENSE
├── CONTRIBUTING.md
├── SECURITY.md
└── CHANGELOG.md
```

## Technology

| Technology | Purpose |
| --- | --- |
| HTML5 | Semantic page structure |
| CSS3 | Responsive interface and visual design |
| Vanilla JavaScript | API requests and UI rendering |
| GitHub REST API | Public profile and repository data |

## Data and privacy

DevScope requests only public information from GitHub's REST API. It does not ask for a GitHub password, access token or private repository permissions. Search results are rendered in the browser and are not sent to a DevScope server.

The unauthenticated GitHub API has rate limits. If you reach a limit, wait before trying again. Private repositories, private contributions and other non-public information cannot be retrieved.

## Limitations

- Language percentages are calculated from the primary language field of the repositories returned by GitHub. They are not byte-level code measurements.
- Repository summaries are based on up to 100 recently updated public repositories.
- GitHub API availability and rate limits are controlled by GitHub.
- This project does not claim to measure developer skill or code quality.

## Roadmap

- [ ] Optional date-range activity view
- [ ] Export a profile summary
- [ ] Repository filtering and sorting
- [ ] Improved language visualization
- [ ] Optional GitHub API token support through a secure server-side deployment

## Contributing

Issues, bug reports and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting changes.

## Credits

Created by **Shanuka Umanga / SHANEX STUDIO**.

This project uses the GitHub REST API. GitHub and its logos are trademarks of GitHub, Inc. This project is an independent, community-built tool and is not affiliated with or endorsed by GitHub.

## License

Released under the [MIT License](LICENSE).
