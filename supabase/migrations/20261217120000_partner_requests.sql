-- Requests sent from playbooks/partners.html (software makers and YouTubers who want to be shown on Spinup).
-- Visitors can only add a row, never read one. The owner reads them in Supabase: Table Editor, partner_requests.
-- Safe to run more than once.
create table if not exists public.partner_requests (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  status     text not null default 'new' check (status in ('new', 'accepted', 'declined')),
  kind       text not null check (kind in ('tool', 'video')),
  deal       text not null check (deal in ('affiliate', 'monthly')),
  name       text not null check (char_length(name) between 2 and 80),
  url        text not null check (url ~* '^https?://[^[:space:]]+$' and char_length(url) <= 300),
  pitch      text not null check (char_length(pitch) between 10 and 140),
  guide      text check (guide ~ '^[a-z0-9-]{1,80}$'),
  email      text not null check (email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' and char_length(email) <= 200)
);
alter table public.partner_requests enable row level security;
revoke all on public.partner_requests from anon, authenticated;
grant insert (kind, deal, name, url, pitch, guide, email) on public.partner_requests to anon;
grant all on public.partner_requests to service_role;

drop policy if exists "anyone can send a request" on public.partner_requests;
create policy "anyone can send a request" on public.partner_requests for insert to anon with check (true);

-- brake for spam: 3 a day per email, 30 an hour in total
create or replace function public.limit_partner_requests() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  new.email := lower(new.email);
  if (select count(*) from public.partner_requests r where r.email = new.email and r.created_at > now() - interval '1 day') >= 3
     or (select count(*) from public.partner_requests r where r.created_at > now() - interval '1 hour') >= 30 then
    raise exception 'too many requests' using errcode = 'PT429';
  end if;
  return new;
end $$;
revoke execute on function public.limit_partner_requests() from public, anon, authenticated;
drop trigger if exists limit_partner_requests on public.partner_requests;
create trigger limit_partner_requests before insert on public.partner_requests for each row execute function public.limit_partner_requests();
