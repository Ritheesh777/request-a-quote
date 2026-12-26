#!/bin/sh
# Runs a private Postgres in .pgdata for machines without Docker.
# Same address and user as docker-compose.yml. Usage: local-db.sh start|stop
set -e
cd "$(dirname "$0")/.."
[ -d /opt/homebrew/opt/postgresql@17/bin ] && PATH="/opt/homebrew/opt/postgresql@17/bin:$PATH"

case "$1" in
  start)
    [ -d .pgdata ] || initdb -D .pgdata -U quotes --auth=trust -E UTF8 >/dev/null
    pg_ctl -D .pgdata status >/dev/null 2>&1 ||
      pg_ctl -D .pgdata -o "-p 5433 -c listen_addresses=localhost -c unix_socket_directories=''" -l .pgdata/server.log -w start
    ;;
  stop) pg_ctl -D .pgdata -m fast stop ;;
  *) echo "Usage: $0 start|stop" >&2; exit 1 ;;
esac
