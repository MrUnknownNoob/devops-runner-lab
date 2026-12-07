async function loadInfo() {
  const list = document.getElementById('info-list');
  try {
    const res = await fetch('/api/info');
    const d = await res.json();

    document.getElementById('version-badge').textContent = 'v' + d.version;
    document.getElementById('env-badge').textContent = 'Env: ' + d.environment;

    const rows = [
      ['Version', d.version],
      ['Git Commit', d.commit.substring(0, 7)],
      ['Deployed By', d.deployedBy],
      ['Environment', d.environment],
      ['Container Hostname', d.hostname],
      ['Platform', d.platform],
      ['Node.js', d.nodeVersion],
      ['Uptime (sec)', d.uptimeSeconds],
      ['Started At', new Date(d.startedAt).toLocaleString()],
    ];
    list.innerHTML = rows
      .map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`)
      .join('');
  } catch (e) {
    list.innerHTML = '<li>Failed to load info</li>';
  }
}
loadInfo();
setInterval(loadInfo, 10000);
