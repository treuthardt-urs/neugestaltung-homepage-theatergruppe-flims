-- Theatergruppe Flims: Tabellen, Rollen und Zugriffsregeln.
-- Rollen: 'admin' (Präsident und Stellvertretung) und 'redaktion' (2 bis 3 Mitglieder).
-- Die Regeln gelten in der Datenbank, nicht nur in der Oberfläche.

create table public.mitglieder (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(email)),
  name text not null,
  rolle text not null default 'redaktion' check (rolle in ('admin','redaktion'))
);
create table public.stueck (
  id text primary key default 'aktuell' check (id = 'aktuell'),
  jahr int not null, titel text not null, untertitel text not null default '', fassung text not null default '',
  schlagzeile text not null default '', inhalt text not null default '',
  farbe text not null default '#b3202c' check (farbe ~ '^#[0-9a-f]{6}$'),
  vorverkauf_ab text not null default '', preis text not null default ''
);
create table public.auffuehrungen (
  id uuid primary key default gen_random_uuid(),
  datum date not null unique, zeit text not null default '20:00', hinweis text not null default '',
  ampel text not null default 'frei' check (ampel in ('frei','wenige','voll'))
);
create table public.barabende (
  id uuid primary key default gen_random_uuid(),
  datum date not null, zeit text not null default 'Nach der Vorstellung',
  titel text not null, text text not null default '', gastgeber text not null default ''
);
create table public.rollen (
  id uuid primary key default gen_random_uuid(),
  sort int not null default 0, rolle text not null, beschreibung text not null default '',
  name text not null default '', figur text not null default 'neutral'
);
create table public.medien (
  id uuid primary key default gen_random_uuid(),
  typ text not null check (typ in ('foto','video','youtube')),
  pfad text not null, titel text not null default '', jahr int not null,
  zweck text not null default 'aktuell',          -- 'aktuell', 'plakat', 'saalplan' oder 'rolle:<id>'
  status text not null default 'wartet' check (status in ('wartet','frei')),
  von text not null default '', erstellt timestamptz not null default now()
);
create table public.archiv ( id uuid primary key default gen_random_uuid(), jahr int not null unique, titel text not null );
create table public.verlauf (
  id bigint generated always as identity primary key,
  zeit timestamptz not null default now(), wer text not null, was text not null
);

-- Wer bin ich? Läuft mit erhöhten Rechten, damit die Mitgliederliste geschützt bleiben kann.
create function public.meine_rolle() returns text language sql stable security definer set search_path = '' as $$
  select rolle from public.mitglieder where email = lower(auth.jwt() ->> 'email') $$;
create function public.mein_name() returns text language sql stable security definer set search_path = '' as $$
  select name from public.mitglieder where email = lower(auth.jwt() ->> 'email') $$;

alter table public.mitglieder enable row level security;
alter table public.stueck enable row level security;
alter table public.auffuehrungen enable row level security;
alter table public.barabende enable row level security;
alter table public.rollen enable row level security;
alter table public.medien enable row level security;
alter table public.archiv enable row level security;
alter table public.verlauf enable row level security;

-- Öffentlich lesbar, nur Mitglieder mit Zugang ändern.
do $$ declare t text; begin
  foreach t in array array['stueck','auffuehrungen','barabende','rollen'] loop
    execute format('create policy lesen on public.%I for select using (true)', t);
    execute format('create policy schreiben on public.%I for all to authenticated using (public.meine_rolle() is not null) with check (public.meine_rolle() is not null)', t);
  end loop;
end $$;

create policy lesen on public.archiv for select using (true);
create policy schreiben on public.archiv for all to authenticated using (public.meine_rolle() = 'admin') with check (public.meine_rolle() = 'admin');

-- Fotos und Videos: öffentlich erst nach Freigabe. Freigeben kann nur die Administration.
create policy lesen on public.medien for select using (status = 'frei' or public.meine_rolle() is not null);
create policy hochladen on public.medien for insert to authenticated with check
  (public.meine_rolle() = 'admin' or (public.meine_rolle() = 'redaktion' and status = 'wartet'));
create policy aendern on public.medien for update to authenticated using (public.meine_rolle() = 'admin') with check (public.meine_rolle() = 'admin');
create policy loeschen on public.medien for delete to authenticated using
  (public.meine_rolle() = 'admin' or (public.meine_rolle() = 'redaktion' and status = 'wartet'));

-- Zugänge verwaltet nur die Administration.
create policy lesen on public.mitglieder for select to authenticated using
  (public.meine_rolle() = 'admin' or email = lower(auth.jwt() ->> 'email'));
create policy verwalten on public.mitglieder for all to authenticated using (public.meine_rolle() = 'admin') with check (public.meine_rolle() = 'admin');
create policy lesen on public.verlauf for select to authenticated using (public.meine_rolle() is not null);

-- Es muss immer mindestens eine Administration geben.
create function public.letzter_admin() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if old.rolle = 'admin' and (tg_op = 'DELETE' or new.rolle <> 'admin') then
    perform 1 from public.mitglieder where rolle = 'admin' for update;
    if (select count(*) from public.mitglieder where rolle = 'admin') <= 1 then
      raise exception 'Es braucht mindestens eine Person mit Administration.';
    end if;
  end if;
  return case when tg_op = 'DELETE' then old else new end;
end $$;
create trigger letzter_admin before update or delete on public.mitglieder for each row execute function public.letzter_admin();

-- Absender setzt die Datenbank, nicht der Browser.
create function public.medien_von() returns trigger language plpgsql security definer set search_path = '' as $$
begin new.von := coalesce(public.mein_name(), new.von); return new; end $$;
create trigger medien_von before insert on public.medien for each row execute function public.medien_von();

-- Verlauf: wer hat wann was geändert.
create function public.protokoll() returns trigger language plpgsql security definer set search_path = '' as $$
declare z jsonb := to_jsonb(case when tg_op = 'DELETE' then old else new end);
begin
  if public.mein_name() is not null then
    insert into public.verlauf(wer, was) values (public.mein_name(),
      case tg_table_name when 'stueck' then 'Stück' when 'auffuehrungen' then 'Aufführung' when 'barabende' then 'Theaterbar'
        when 'rollen' then 'Besetzung' when 'medien' then 'Foto/Video' when 'archiv' then 'Archiv' else 'Zugang' end
      || case tg_op when 'INSERT' then ' hinzugefügt: ' when 'DELETE' then ' gelöscht: ' else ' geändert: ' end
      || coalesce(nullif(z ->> 'titel',''), z ->> 'rolle', z ->> 'datum', '') 
      || case when tg_table_name = 'auffuehrungen' then ' (' || (z ->> 'ampel') || ')' when tg_table_name = 'medien' then ' (' || (z ->> 'status') || ')'
         when tg_table_name = 'mitglieder' then ' (' || (z ->> 'name') || ')' else '' end);
  end if;
  return null;
end $$;
do $$ declare t text; begin
  foreach t in array array['stueck','auffuehrungen','barabende','rollen','medien','archiv','mitglieder'] loop
    execute format('create trigger protokoll after insert or update or delete on public.%I for each row execute function public.protokoll()', t);
  end loop;
end $$;

-- Dateiablage: privat. Eine Datei ist erst abrufbar, wenn ihr Eintrag freigegeben ist.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('medien','medien',false,52428800,array['image/jpeg','video/mp4','video/webm']);
create policy medien_lesen on storage.objects for select using
  (bucket_id = 'medien' and (public.meine_rolle() is not null or exists (select 1 from public.medien m where m.pfad = name and m.status = 'frei')));
create policy medien_hochladen on storage.objects for insert to authenticated with check (bucket_id = 'medien' and public.meine_rolle() is not null);
create policy medien_loeschen on storage.objects for delete to authenticated using
  (bucket_id = 'medien' and (public.meine_rolle() = 'admin' or (public.meine_rolle() = 'redaktion' and not exists (select 1 from public.medien m where m.pfad = name and m.status = 'frei'))));
