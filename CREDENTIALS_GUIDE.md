# DigitalOcean Credentials Guide

You need two different types of credentials for this project.

| Credential Type | Purpose | Where to use |
| :--- | :--- | :--- |
| **Spaces Access Keys** | **File Storage** (Uploading images/docs) | Backend Environment Variables (`.env`) |
| **Personal Access Token (PAT)** | **Automated Deployment** (CI/CD) | GitHub Repository Secrets |

---

## 1. Get Spaces Access Keys (For Storage)
**Do this for the File Upload feature.**

1.  Log in to [DigitalOcean Control Panel](https://cloud.digitalocean.com/).
2.  Click **API** in the main left sidebar.
3.  **Important**: Click the **Spaces Keys** tab (It is next to "Tokens/Keys").
    > *Do not use "Personal Access Tokens" for this.*
4.  Click **Generate New Key**.
5.  Name it `NauticalSports-Storage`.
6.  **Copy the Key** and **Secret** immediately.
    -   `SPACES_KEY`: The shorter string (e.g., `DO00...`).
    -   `SPACES_SECRET`: The longer string (hidden).

---

## 2. Get Personal Access Token (For Deployment)
**Do this for the GitHub Actions (CI/CD) feature.**
*This matches the screen you significantly found.*

1.  Go to **API** -> **Tokens/Keys** tab.
2.  Click **Generate New Token**.
3.  Name it `GitHub-Action-Deploy`.
4.  **Expiration**: Set to "No Expiry" or 30 days.
5.  **Scopes**: select **Full Access** (or at least `read` and `write` for Apps).
6.  Click **Generate Token**.
7.  Copy the long string starting with `dop_v1_...`.
8.  **Add to GitHub**:
    -   Go to your GitHub Repo -> Settings -> Secrets and variables -> Actions.
    -   New Repository Secret.
    -   Name: `DIGITALOCEAN_ACCESS_TOKEN`.
    -   Value: Paste the token.
