#!/bin/sh
# Prüft die Zugriffsregeln in einer frischen, temporären Postgres-Datenbank. Als root: sh supabase/rechte-test.sh
cd "$(dirname "$0")" || exit 1
B=$(ls -d /usr/lib/postgresql/*/bin | tail -1); P=$(mktemp -d); chown postgres "$P"
su postgres -c "$B/initdb -D $P/d -A trust >/dev/null && $B/pg_ctl -D $P/d -o '-p 5544 -k $P -c listen_addresses=' -w start >/dev/null"
R=0; for f in rechte-test-umgebung.sql migrations/*.sql rechte-test.sql; do psql -q -t -h "$P" -p 5544 -U postgres -v ON_ERROR_STOP=1 < "$f" 2>&1 | grep -E 'NOTICE|ERROR'; done | tee "$P.log"
grep -q ERROR "$P.log" && R=1; su postgres -c "$B/pg_ctl -D $P/d stop >/dev/null"; rm -rf "$P" "$P.log"; exit $R
