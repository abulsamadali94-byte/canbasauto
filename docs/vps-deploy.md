# VPS Deploy (Phase 2 draft) — http://184.94.215.132/

This is a **draft runbook**. Do not run blindly on a live server without backup.

## What this deploys
- React frontend (Vite build) served by Node/Express
- Node API (`server/index.js`) with local JSON DB (`server/db.json`)
- Open-source only (no paid plugins/services)

## 1) Server prerequisites (Ubuntu/Debian VPS)
```bash
sudo apt update
sudo apt install -y git curl nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm i -g pm2
```

## 2) Upload code
```bash
sudo mkdir -p /var/www/canbasauto
sudo chown -R $USER:$USER /var/www/canbasauto
cd /var/www/canbasauto
git clone https://github.com/abulsamadali94-byte/canbasauto.git .
npm ci
npm run build
```

## 3) Environment file (DO NOT COMMIT)
Create `/var/www/canbasauto/.env`:
```env
ADMIN_EMAIL=abulsamadali94@gmail.com
ADMIN_INITIAL_PASSWORD=Set-A-Strong-Temporary-Password-Here
PORT=3001
JWT_SECRET=replace-with-long-random-secret
PUBLIC_BASE_URL=http://184.94.215.132
CANBAS_WHATSAPP_NUMBER=+905526398783
```

## 4) Start with PM2
```bash
cd /var/www/canbasauto
export $(grep -v '^#' .env | xargs)
pm2 start server/index.js --name canbasauto --update-env
pm2 save
pm2 startup
```

## 5) Nginx reverse proxy
Create `/etc/nginx/sites-available/canbasauto`:
```nginx
server {
  listen 80;
  server_name 184.94.215.132;

  location / {
    proxy_pass http://127.0.0.1:3001;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

Enable:
```bash
sudo ln -s /etc/nginx/sites-available/canbasauto /etc/nginx/sites-enabled/canbasauto
sudo nginx -t
sudo systemctl reload nginx
```

## 6) First login / security
- Login at `http://184.94.215.132/admin`
- Use `ADMIN_EMAIL` + `ADMIN_INITIAL_PASSWORD` (first bootstrap only)
- Change password immediately from admin
- Then remove `ADMIN_INITIAL_PASSWORD` from env and restart PM2

## 7) Backups
Back up:
- `/var/www/canbasauto/server/db.json`
- `/var/www/canbasauto/.env`
- uploaded media (when media uploads are added)

## Important security gaps (must fix before production use)
- Replace temp-password bootstrap with one-time expiring set-password link
- Add 2FA for all admins
- Add rate limiting / brute-force protection
- Move from JSON file DB to real DB (SQLite/Postgres/MySQL)
- Add HTTPS (Let's Encrypt) when domain is ready
- Add audit logs and backups off-server
