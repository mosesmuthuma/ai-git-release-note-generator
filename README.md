# AI Git Release Note Generator


\<p align="center">
&#x20; \*\*Transform GitHub commit histories into clear, structured release notes using artificial intelligence.\*\*
\</p>

---

##  Overview

AI Git Release Note Generator is an AI-powered software development tool designed to simplify the process of writing software release notes.

The application retrieves commit information from GitHub repositories, processes the commit history, and uses Google's Gemini AI to generate meaningful release notes.

Instead of manually reviewing individual commits and writing release summaries, developers can use AI to turn development activity into more readable release documentation.

##  Core Features

- **GitHub Integration:** Fetches commit information from GitHub repositories.
- **Commit Parsing:** Processes commit messages and extracts relevant development information.
- **AI-Powered Generation:** Uses Google's Gemini API to generate release notes.
- **Automated Documentation:** Reduces the manual effort involved in preparing release summaries.
- **Modern Web Interface:** Built with modern web development technologies.

## 🛠️ Technology Stack

| Technology        | Purpose                            |
| ----------------- | ---------------------------------- |
| Next.js           | Web application framework          |
| TypeScript        | Application development            |
| Google Gemini API | AI-powered release note generation |
| GitHub API        | Repository and commit information  |

## ⚙️ Application Workflow

1. Connect to or provide a GitHub repository.
2. Retrieve the relevant commit history.
3. Parse and process commit information.
4. Send the processed information to Gemini.
5. Generate structured release notes.


## 💻 Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js installed.
- npm package manager.
- Git installed.
- A Google Gemini API key.
- GitHub access and any required API credentials.

### 1. Clone the repository

```bash
git clone https://github.com/mosesmuthuma/ai-git-release-note-generator.git
```

### 2. Navigate into the project

```bash
cd ai-git-release-note-generator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

Add the environment variables required by the application, using the exact names expected by the source code.

Never commit API keys or other secrets to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

##  Security

- Keep API credentials in environment variables.
- Never expose private API keys in client-side code.
- Do not commit `.env.local` or other secret-containing files.
- Apply appropriate validation to external API inputs.

##  Project Objectives

This project explores practical applications of artificial intelligence in software engineering, particularly automated documentation and developer productivity.

It demonstrates the integration of external APIs, commit-history processing, and AI-assisted content generation in a modern web application.

##  Future Improvements

Potential enhancements include:

- Support for additional release note formats.
- Improved release categorization.
- Version-based release note generation.
- Exporting release notes in Markdown.
- Enhanced repository selection and filtering.
- Improved user experience and interface animations.
- Deployment as a publicly accessible web application.

##  Developer

**Moses Muthuma**

Computer Science Graduate | Full-Stack Developer | JavaScript & TypeScript

I enjoy building practical digital solutions, exploring AI integration, and developing modern web applications.

- GitHub: [@mosesmuthuma](https://github.com/mosesmuthuma)
- Portfolio: [My Developer Portfolio](https://portfolio-web-rcnh.onrender.com)

---



