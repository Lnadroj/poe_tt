# poe_tt

A React + Vite dashboard, served by nginx in Docker. It's meant to stay on all the time and be reachable from any device on your local network.

## Run it (always on)

Requirements: [Docker Desktop](https://www.docker.com/products/docker-desktop/), or OrbStack/Colima.

```bash
docker compose up -d --build
```

- On this machine: http://localhost:8080
- From another device on your Wi-Fi: `http://<this-machine's-LAN-IP>:8080`

  Find the IP with `ipconfig getifaddr en0` (macOS).

`restart: unless-stopped` brings the container back after crashes and reboots, as long as Docker itself starts at login. In Docker Desktop, turn on **Settings → General → Start Docker Desktop when you sign in**.

After you change the code, run the same command again to rebuild:

```bash
docker compose up -d --build
```

Stop it with `docker compose down`.

## Local development

Requires Node 20+.

```bash
npm install
npm run dev
```

The dev server listens on your LAN too (http://<LAN-IP>:5173) and hot-reloads.

## Host on GitHub Pages

`.github/workflows/pages.yml` builds and publishes the site on every push to `main`. One-time setup on GitHub:

1. The repo must be public, unless your GitHub plan includes Pages for private repos. The site itself is public either way.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main`, or run the workflow by hand from the **Actions** tab.

The site is served at `https://<username>.github.io/<repo-name>/`.

## Notes

- If another computer can't connect, allow incoming connections for Docker in macOS **System Settings → Network → Firewall**.
- Give this machine a fixed IP (a DHCP reservation in your router) so the URL doesn't change.
- To stop the Mac sleeping, set **System Settings → Energy → Prevent automatic sleeping when the display is off**. A sleeping Mac serves nothing.
