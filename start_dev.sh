#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SMS_PORT="${SMS_PORT:-5001}"
DIGIT_PORT="${DIGIT_PORT:-5002}"
VITE_PORT="${VITE_PORT:-5173}"

PIDS=()

cleanup() {
  echo ""
  echo "[start_dev] Stopping all services..."
  for pid in "${PIDS[@]:-}"; do
    if kill -0 "$pid" 2>/dev/null; then
      kill "$pid" 2>/dev/null || true
    fi
  done
  wait 2>/dev/null || true
  echo "[start_dev] All services stopped."
}

trap cleanup EXIT INT TERM

check_port() {
  local port="$1"
  local name="$2"
  if ss -ltn 2>/dev/null | grep -q ":${port} " || lsof -iTCP:"${port}" -sTCP:LISTEN >/dev/null 2>&1; then
    echo "[start_dev] ERROR: Port ${port} (${name}) is already in use."
    echo "[start_dev] Stop the existing process or override via env vars (SMS_PORT, DIGIT_PORT, VITE_PORT)."
    exit 1
  fi
}

check_port "$SMS_PORT" "Student Management System Flask"
check_port "$DIGIT_PORT" "Handwritten Digit Recognition Flask"
check_port "$VITE_PORT" "React Vite Frontend"

echo "[start_dev] Starting Student Management System Flask on http://127.0.0.1:${SMS_PORT} ..."
(
  cd "$ROOT_DIR/01_python/student_management_system"
  exec python3 -u -c "import api; api.app.run(host='127.0.0.1', port=${SMS_PORT}, use_reloader=False)"
) > >(sed -u 's/^/[SMS-5001] /') 2>&1 &
PIDS+=($!)

echo "[start_dev] Starting Handwritten Digit Recognition Flask on http://127.0.0.1:${DIGIT_PORT} ..."
(
  cd "$ROOT_DIR/02_data_science/numpy/digit_recognition"
  exec python3 -u -c "import app; app.app.run(host='127.0.0.1', port=${DIGIT_PORT}, use_reloader=False)"
) > >(sed -u 's/^/[DIGIT-5002] /') 2>&1 &
PIDS+=($!)

echo "[start_dev] Starting React/Vite frontend on http://127.0.0.1:${VITE_PORT} ..."
(
  cd "$ROOT_DIR/portfolio"
  exec npm run dev -- --host 127.0.0.1 --port "$VITE_PORT" --strictPort
) > >(sed -u 's/^/[VITE-5173] /') 2>&1 &
PIDS+=($!)

echo "[start_dev] All 3 services launched (Ctrl+C to stop all)."
wait
