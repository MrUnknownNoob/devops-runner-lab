# 🚀 DevOps Demo Project

A simple Node.js app that is built into a Docker image and automatically deployed by **GitHub Actions** using **self-hosted runners** on a **Linux VM** and a **Windows machine**.

The web page shows live deployment details (version, commit SHA, who deployed it, environment, hostname), so every pipeline run produces a visible change.

## Project Structure

```
devops-demo/
├── server.js                  # Node.js backend (zero dependencies)
├── public/
│   ├── index.html             # ✏️ Frontend content and structure
│   ├── style.css              # ✏️ Theme colors and design (see :root variables)
│   └── app.js                 # Fetches /api/info and renders it on the page
├── test/server.test.js        # Automated tests
├── Dockerfile
├── docker-compose.yml
├── .github/workflows/
│   ├── ci.yml                 # Runs tests on GitHub-hosted runner
│   ├── deploy-linux.yml       # Deploys via Linux self-hosted runner
│   └── deploy-windows.yml     # Deploys via Windows self-hosted runner
└── scripts/
    ├── setup-runner-linux.sh
    └── setup-runner-windows.ps1
```

## Endpoints

| Path | Description |
|---|---|
| `/` | Frontend page |
| `/health` | Health check, returns `{"status":"ok"}` |
| `/api/info` | JSON with version, commit, environment, host info |

## 1. Run Locally (without Docker)

```bash
npm start        # http://localhost:3000
npm test
```

Requires Node.js 18 or newer.

## 2. Run Locally with Docker

```bash
docker compose up -d --build     # http://localhost:8080
docker compose down              # stop
```

## 3. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<USER>/<REPO>.git
git push -u origin main
```

## 4. Set Up Self-Hosted Runners

Go to **Repo → Settings → Actions → Runners → New self-hosted runner** to get the download URL and registration token.

**Linux VM**
- Follow `scripts/setup-runner-linux.sh`
- Register the runner with the label `linux`
- Install it as a service: `sudo ./svc.sh install && sudo ./svc.sh start`

**Windows**
- Install Docker Desktop (Linux containers mode)
- Follow `scripts/setup-runner-windows.ps1`
- Register the runner with the label `windows` and run it as a service

Both runners should show as **Idle** in the Runners page when ready.

## 5. Deploy

Push to `main` (or use **Actions → Run workflow**). The pipeline will:

1. Run tests
2. Build the Docker image on the runner machine
3. Start the container with `docker compose up -d --build`
4. Run a health check
5. Remove old images

| Target | URL |
|---|---|
| Linux VM | `http://<VM-IP>:8080` |
| Windows | `http://localhost:8081` |

## 6. Demo Flow

1. Edit `public/index.html` (your name, text) and `public/style.css` (change `--primary` color)
2. Commit and push to `main`
3. Watch the run in the **Actions** tab
4. Refresh the page and point out the new **version** (`1.0.<run_number>`), **commit SHA**, and **deployed by** value

## Customization Cheat Sheet

| I want to change | Edit |
|---|---|
| Page title, text, pipeline steps | `public/index.html` |
| Colors, fonts, layout | `public/style.css` |
| Info shown on the page | `public/app.js` |
| API response | `server.js` |
| Exposed port | `HOST_PORT` in the workflow files |
| Runner target | `runs-on` labels in the workflow files |

## Troubleshooting

| Problem | Fix |
|---|---|
| `permission denied` on Docker (Linux) | `sudo usermod -aG docker $USER`, then restart the runner service |
| Runner shows Offline | Linux: `sudo ./svc.sh status`. Windows: check the `actions.runner.*` service |
| Port already in use | Change `HOST_PORT` in the workflow |
| Docker fails on Windows | Make sure Docker Desktop is running in Linux containers mode |
| Page not reachable from outside | Open the port in the VM firewall / cloud security group |

## Security Notes

- Use self-hosted runners with **private repositories only**. On public repos, pull requests from forks can run arbitrary code on your machine.
- Never commit secrets. Use **Settings → Secrets and variables → Actions** instead.
