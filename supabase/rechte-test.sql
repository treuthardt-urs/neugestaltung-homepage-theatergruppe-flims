-- Prüft die Rollenregeln in einer leeren Testdatenbank (siehe README).
\set ON_ERROR_STOP on
create function pg_temp.als(e text) returns void language sql as $$ select set_config('request.jwt.claims', json_build_object('email',e)::text, false) $$;
create function pg_temp.erwarte(was text, sql text, soll text) returns void language plpgsql as $$
declare ist text; n int; begin
  begin execute sql; get diagnostics n = row_count; ist := case when n > 0 then 'ja' else 'nein' end;
  exception when others then ist := 'nein'; end;
  if ist <> soll then raise exception 'FEHLER % (soll %, ist %)', was, soll, ist; end if; raise notice 'ok  %', was; end $$;
insert into mitglieder(email,name,rolle) values ('a@x.ch','Admin','admin'),('r@x.ch','Red','redaktion');
insert into medien(id,typ,pfad,jahr,status) values ('00000000-0000-4000-8000-0000000000aa','foto','2027/w.jpg',2027,'wartet'),('00000000-0000-4000-8000-0000000000bb','foto','2027/f.jpg',2027,'frei');
insert into storage.objects(bucket_id,name) values ('medien','2027/w.jpg'),('medien','2027/f.jpg');
set role anon; select pg_temp.als('');
select pg_temp.erwarte('Besucher sieht Stück','select 1 from stueck','ja');
select pg_temp.erwarte('Besucher ändert keine Ampel','update auffuehrungen set ampel=''voll''','nein');
select pg_temp.erwarte('Besucher legt nichts an','insert into barabende(datum,titel) values (now(),''x'')','nein');
select pg_temp.erwarte('Besucher sieht keine Zugänge','select 1 from mitglieder','nein');
select pg_temp.erwarte('Besucher sieht keinen Verlauf','select 1 from verlauf','nein');
select pg_temp.erwarte('Besucher sieht freies Foto','select 1 from medien where status=''frei''','ja');
select pg_temp.erwarte('Besucher sieht wartendes Foto nicht','select 1 from medien where status=''wartet''','nein');
select pg_temp.erwarte('Besucher öffnet wartende Datei nicht','select 1 from storage.objects where name=''2027/w.jpg''','nein');
select pg_temp.erwarte('Besucher öffnet freie Datei','select 1 from storage.objects where name=''2027/f.jpg''','ja');
set role authenticated; select pg_temp.als('fremd@x.ch');
select pg_temp.erwarte('Fremdes Konto ändert nichts','update auffuehrungen set ampel=''voll''','nein');
select pg_temp.erwarte('Fremdes Konto macht sich nicht zum Admin','insert into mitglieder(email,name,rolle) values (''fremd@x.ch'',''F'',''admin'')','nein');
select pg_temp.als('R@x.ch');
select pg_temp.erwarte('Redaktion stellt Ampel um','update auffuehrungen set ampel=''voll'' where hinweis=''Première''','ja');
select pg_temp.erwarte('Redaktion trägt Barabend ein','insert into barabende(datum,titel) values (''2027-02-04'',''Test'')','ja');
select pg_temp.erwarte('Redaktion lädt Foto hoch (wartet)','insert into medien(typ,pfad,jahr,von) values (''foto'',''2027/x.jpg'',2027,''Admin'')','ja');
select pg_temp.erwarte('Absender lässt sich nicht fälschen','select 1 from medien where pfad=''2027/x.jpg'' and von=''Red''','ja');
select pg_temp.erwarte('Redaktion lädt nicht direkt frei hoch','insert into medien(typ,pfad,jahr,status) values (''foto'',''2027/y.jpg'',2027,''frei'')','nein');
select pg_temp.erwarte('Redaktion gibt nichts frei','update medien set status=''frei''','nein');
select pg_temp.erwarte('Redaktion löscht freies Foto nicht','delete from medien where status=''frei''','nein');
select pg_temp.erwarte('Redaktion löscht freie Datei nicht','delete from storage.objects where name=''2027/f.jpg''','nein');
select pg_temp.erwarte('Redaktion wird nicht Admin','update mitglieder set rolle=''admin'' where email=''r@x.ch''','nein');
select pg_temp.erwarte('Redaktion sieht Verlauf','select 1 from verlauf','ja');
select pg_temp.erwarte('Redaktion fälscht Verlauf nicht','insert into verlauf(wer,was) values (''x'',''y'')','nein');
select pg_temp.erwarte('Redaktion schliesst Saison nicht ab','insert into archiv(jahr,titel) values (2027,''x'')','nein');
select pg_temp.als('a@x.ch');
select pg_temp.erwarte('Admin schliesst Saison ab','insert into archiv(jahr,titel) values (2027,''x'')','ja');
select pg_temp.erwarte('Admin gibt Foto frei','update medien set status=''frei'' where pfad=''2027/x.jpg''','ja');
select pg_temp.erwarte('Admin legt Zugang an','insert into mitglieder(email,name) values (''neu@x.ch'',''Neu'')','ja');
select pg_temp.erwarte('Letzter Admin bleibt (löschen)','delete from mitglieder where email=''a@x.ch''','nein');
select pg_temp.erwarte('Letzter Admin bleibt (Rolle)','update mitglieder set rolle=''redaktion'' where email=''a@x.ch''','nein');
