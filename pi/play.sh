#!/usr/bin/env bash
# Plays Team Pong on a TV through a Raspberry Pi whose kiosk is a systemd service running Chromium in cage.
# Usage: PI=user@host pi/play.sh [install|play|stop]   (default: play)
#   install  build, copy to ~/team-pong on the Pi and start the server; the TV is left alone
#   play     install, then show the game on the TV at 1080p, 60 Hz, with sound
#   stop     put the kiosk back and stop the server
# Nothing outside ~/team-pong survives a reboot of the Pi.
set -euo pipefail
cd "$(dirname "$0")/.."

: "${PI:?set PI=user@host, the Raspberry Pi}"
PORT=8090
KIOSK=games-kiosk.service
OVERRIDE=/run/systemd/system/$KIOSK.d
MODE=1920x1080@60 # a Pi 4 picks 4K at 30 Hz by itself, too slow to play

install() {
  npm run build
  local listed deps
  listed=$(npm ls --omit=dev --all --parseable | grep -o 'node_modules/.*')
  mapfile -t deps <<<"$listed"
  rsync -aR --delete package.json server web/shared dist "${deps[@]}" "$PI:team-pong/"
  ssh "$PI" PORT=$PORT bash -s <<'PI_SIDE'
set -euo pipefail
cd ~/team-pong
[ -x usr/bin/wlr-randr ] || { apt-get download wlr-randr && dpkg -x wlr-randr_*.deb . && rm wlr-randr_*.deb; }
sudo systemctl stop team-pong 2>/dev/null || true
sudo systemd-run --quiet --collect --unit=team-pong --uid="$USER" --working-directory="$PWD" --setenv=PORT="$PORT" \
  "$(command -v node)" server/index.js
curl -sfo /dev/null --retry 20 --retry-delay 1 --retry-connrefused "http://localhost:$PORT/screen"
PI_SIDE
  echo "Server: http://${PI#*@}:$PORT/screen"
}

play() {
  ssh "$PI" OVERRIDE=$OVERRIDE KIOSK=$KIOSK PORT=$PORT MODE=$MODE bash -s <<'PI_SIDE'
set -euo pipefail
sudo mkdir -p "$OVERRIDE"
sudo tee "$OVERRIDE/team-pong.conf" >/dev/null <<UNIT
[Service]
ExecStart=
ExecStart=/usr/bin/cage -s -- /usr/bin/chromium --kiosk --ozone-platform=wayland --noerrdialogs --no-first-run --disable-session-crashed-bubble --password-store=basic --disable-features=Translate --autoplay-policy=no-user-gesture-required http://localhost:$PORT/screen
UNIT
sudo systemctl daemon-reload
sudo systemctl restart "$KIOSK"
export XDG_RUNTIME_DIR=/run/user/$UID WAYLAND_DISPLAY=wayland-0
for _ in $(seq 20); do
  sleep 1
  output=$(~/team-pong/usr/bin/wlr-randr 2>/dev/null | awk 'NR == 1 { print $1 }') && [ -n "$output" ] && break
done
[ -n "$output" ] && ~/team-pong/usr/bin/wlr-randr --output "$output" --mode "$MODE" \
  || { echo "The TV did not switch to $MODE; run this script with stop to put the kiosk back." >&2; exit 1; }
PI_SIDE
  echo "Team Pong is on the TV: scan its QR code with a phone on the same Wi-Fi."
}

stop() {
  # shellcheck disable=SC2029 # the paths are set here
  ssh "$PI" "sudo systemctl stop team-pong 2>/dev/null; sudo rm -rf $OVERRIDE && sudo systemctl daemon-reload && sudo systemctl restart $KIOSK"
}

case "${1:-play}" in
  install) install ;;
  play) install; play ;;
  stop) stop ;;
  *) echo "usage: PI=user@host pi/play.sh [install|play|stop]" >&2; exit 2 ;;
esac
