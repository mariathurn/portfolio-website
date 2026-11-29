#!/bin/bash
# Builds the portfolio and uploads it to the web host: `npm run deploy:web`.
# Stops before uploading if the build looks wrong. Uploads new and changed
# files only and never deletes anything on the server.
#
# Needs lftp (`brew install lftp`) and .env.deploy.local in the project
# folder (never committed, .gitignore):
#   DEPLOY_HOST=sftp://ssh.example.de   (or ftp://ftp.example.de: then
#                                        always encrypted, ftp:ssl-force)
#   DEPLOY_USER=…
#   DEPLOY_PASSWORD=…                   (leave out for sftp with an SSH key)
#   DEPLOY_DIR=/mariathurn              (the folder mariathurn.de is served from)
set -euo pipefail
cd "$(dirname "$0")/.."

fail() { echo "✗ $*" >&2; exit 1; }

[ -f .env.deploy.local ] || fail ".env.deploy.local fehlt (siehe scripts/deploy-web.sh)."
set -a; source .env.deploy.local; set +a
: "${DEPLOY_HOST:?DEPLOY_HOST fehlt in .env.deploy.local}"
: "${DEPLOY_USER:?DEPLOY_USER fehlt in .env.deploy.local}"
: "${DEPLOY_DIR:?DEPLOY_DIR fehlt in .env.deploy.local}"
command -v lftp >/dev/null || fail "lftp fehlt: brew install lftp"

npm run build

# The checks: both pages, their scripts, the static files from public/.
[ -f dist/index.html ] && grep -q "mariathurn.de" dist/index.html || fail "dist/index.html ist nicht die Startseite."
[ -f dist/work/schafi/index.html ] || fail "dist/work/schafi/index.html fehlt."
ls dist/assets/*.js >/dev/null 2>&1 || fail "dist/assets enthält keine Skripte."
[ -f dist/theme-init.js ] && [ -f dist/og-image.jpg ] && [ -f dist/datenschutz.html ] || fail "Dateien aus public/ fehlen in dist/."
echo "✓ Build geprüft"

# Upload: new and changed files only, hidden ones included, nothing deleted.
# The lftp commands must stay on one line: split over several lines, lftp
# runs mirror before it has connected ("mirror: Not connected").
# --no-perms skips chmod, which the server doesn't know.
export LFTP_PASSWORD="${DEPLOY_PASSWORD:-}"
lftp ${DEPLOY_PASSWORD:+--env-password} -u "$DEPLOY_USER" -e "set cmd:fail-exit yes; set sftp:auto-confirm yes; set ftp:ssl-force yes; set ssl:verify-certificate yes; mirror --reverse --only-newer --no-perms --verbose=1 --exclude-glob .DS_Store dist/ ${DEPLOY_DIR}; bye" "$DEPLOY_HOST"

# The live site answers with the new build (its hashed script name).
bundle=$(grep -o 'assets/[^"]*\.js' dist/index.html | head -1)
[ -n "$bundle" ] || fail "Kein Skript in dist/index.html gefunden."
curl -fsS --max-time 20 https://mariathurn.de/ | grep -q "$bundle" || fail "Hochgeladen, aber mariathurn.de zeigt noch nicht $bundle."
curl -fsS --max-time 20 -o /dev/null https://mariathurn.de/work/schafi/ || fail "mariathurn.de/work/schafi/ antwortet nicht."
echo "✓ mariathurn.de ist aktuell ($bundle)"
