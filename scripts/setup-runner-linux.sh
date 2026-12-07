#!/usr/bin/env bash
# Linux VM e Docker + GitHub self-hosted runner setup guide
set -e

echo "==> 1. Docker install"
if ! command -v docker &>/dev/null; then
  curl -fsSL https://get.docker.com | sudo sh
fi
sudo usermod -aG docker "$USER"

cat <<'MSG'

==> 2. Runner install (token lagbe)
GitHub repo -> Settings -> Actions -> Runners -> New self-hosted runner -> Linux
Okhane jei commands dibe seigulo ei VM e chalao. Example:

  mkdir actions-runner && cd actions-runner
  curl -o actions-runner-linux-x64.tar.gz -L <URL-from-github>
  tar xzf actions-runner-linux-x64.tar.gz
  ./config.sh --url https://github.com/<USER>/<REPO> --token <TOKEN> --labels linux

==> 3. Service hisebe chalao (reboot er por o auto start hobe)
  sudo ./svc.sh install
  sudo ./svc.sh start
  sudo ./svc.sh status

NOTE: docker group e add korar por logout/login koro (ba `newgrp docker`).
MSG
