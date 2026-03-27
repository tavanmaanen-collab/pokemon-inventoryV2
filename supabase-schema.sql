-- Run this in your Supabase project: Dashboard → SQL Editor → New query

-- Items table
create table if not exists items (
  id              uuid primary key default gen_random_uuid(),
  item_code       text unique not null,
  qr_value        text unique not null,
  name            text not null,
  set_name        text,
  card_number     text,
  condition       text,
  language        text,
  purchase_price  numeric(10,2),
  estimated_value numeric(10,2),
  status          text not null default 'in_stock'
                    check (status in ('in_stock','sold')),
  date_received   date,
  notes           text,
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

-- Transactions table
create table if not exists transactions (
  id               uuid primary key default gen_random_uuid(),
  item_id          uuid not null references items(id) on delete cascade,
  transaction_type text not null check (transaction_type in ('incoming','sale')),
  amount           numeric(10,2),
  transaction_date timestamptz default now(),
  sales_channel    text,
  notes            text,
  created_at       timestamptz default now()
);

-- Index for fast lookups
create index if not exists items_item_code_idx on items(item_code);
create index if not exists items_status_idx    on items(status);
create index if not exists txs_item_id_idx     on transactions(item_id);

-- Auto-update updated_at on items
create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger items_updated_at
  before update on items
  for each row execute function update_updated_at();
