-- StudySprint schema. Run once in Supabase → SQL Editor → New query → Run.

create table if not exists decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz default now()
);

create table if not exists cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz default now()
);

-- Study mode reads all cards of one deck ordered by box, then age.
create index if not exists cards_deck_box_idx on cards (deck_id, box, created_at);

-- Lock both tables: no access from the browser.
-- Only our server (with the secret key) can read and write.
alter table decks enable row level security;
alter table cards enable row level security;

-- Newer Supabase projects don't grant table access to API roles by default.
-- Grant it to the server-only role (used by SUPABASE_SECRET_KEY), never to anon.
grant select, insert, update, delete on table public.decks, public.cards to service_role;
