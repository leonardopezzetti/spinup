-- Spinup shop: who bought what, and the keys that open the encrypted guides.
-- Browsers can never read these tables: only the two edge functions (service role) do.

create table public.purchases (
  session_id     text primary key,                                    -- Stripe Checkout Session, or 'manual:…' for a gift
  product        text not null,                                       -- guide slug, or 'all'
  email          text not null check (email = lower(email)),
  user_id        uuid references auth.users (id) on delete set null,  -- set when the buyer was signed in while paying
  payment_intent text,
  status         text not null check (status in ('paid', 'refunded')),
  livemode       boolean,                                             -- null = valid in both test and live (gifts)
  amount         integer,
  currency       text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index purchases_email on public.purchases (email);
create index purchases_user on public.purchases (user_id);

create table public.guide_keys (slug text primary key, cek text not null);

alter table public.purchases enable row level security;
alter table public.guide_keys enable row level security;
revoke all on public.purchases, public.guide_keys from anon, authenticated;
grant all on public.purchases, public.guide_keys to service_role;

-- "security definer" because it looks the buyer up in auth.users; only the service role may call it.
-- Safe to call many times, in any order: a refund is final, an older "paid" message cannot undo it.
create function public.record_purchase(p jsonb) returns void language sql security definer set search_path = '' as $$
  insert into public.purchases (session_id, product, email, user_id, payment_intent, status, livemode, amount, currency)
  values (p->>'session_id', p->>'product', lower(p->>'email'),
          (select u.id from auth.users u where u.id::text = p->>'user_id'),
          p->>'payment_intent', p->>'status', (p->>'livemode')::boolean, (p->>'amount')::integer, p->>'currency')
  on conflict (session_id) do update set
    status = case when public.purchases.status = 'refunded' then 'refunded' else excluded.status end,
    user_id = coalesce(public.purchases.user_id, excluded.user_id),
    updated_at = now();
$$;

-- What may this visitor open? By account (email or id), or for 24 hours by the checkout session they just paid.
create function public.owned_products(p_email text, p_user uuid, p_sessions text[], p_live boolean)
returns table (product text, email text, session_id text) language sql stable security invoker set search_path = '' as $$
  select b.product, b.email, b.session_id from public.purchases b
  where b.status = 'paid' and (b.livemode is null or b.livemode = p_live)
    and (b.email = lower(p_email) or b.user_id = p_user
         or (b.session_id = any (p_sessions) and b.created_at > now() - interval '24 hours'));
$$;

create function public.guide_key(p_slug text) returns text language sql stable security invoker set search_path = '' as $$
  select cek from public.guide_keys where slug = p_slug;
$$;

revoke execute on function public.record_purchase(jsonb), public.owned_products(text, uuid, text[], boolean), public.guide_key(text) from public, anon, authenticated;
grant execute on function public.record_purchase(jsonb), public.owned_products(text, uuid, text[], boolean), public.guide_key(text) to service_role;
