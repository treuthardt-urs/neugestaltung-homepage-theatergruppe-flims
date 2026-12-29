create role anon; create role authenticated; create schema auth; create schema storage;
create function auth.jwt() returns jsonb language sql stable as $$ select nullif(current_setting('request.jwt.claims',true),'')::jsonb $$;
create table storage.buckets(id text primary key,name text,public bool,file_size_limit bigint,allowed_mime_types text[]);
create table storage.objects(id serial,bucket_id text,name text); alter table storage.objects enable row level security;
grant usage on schema public,auth,storage to anon,authenticated;
alter default privileges in schema public grant all on tables to anon,authenticated; alter default privileges in schema public grant all on sequences to anon,authenticated;
grant all on all tables in schema storage to anon,authenticated;
