-- 1. جدول پروفایل کاربران (بدون افشای هیچ نقش ویژه در کلاینت)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text default 'کاربر ویترین',
  avatar_url text default './assets/logos/woman-glamour.svg',
  fans_count integer not null default 0,
  following_count integer not null default 0,
  friends_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. جدول کیف‌پول سه‌ارزی + سکه داخلی
create table if not exists public.wallets (
  user_id uuid primary key references auth.users(id) on delete cascade,
  coins bigint not null default 0 check (coins >= 0),
  bonus_coins bigint not null default 0 check (bonus_coins >= 0),
  usd_balance numeric(14,2) not null default 0 check (usd_balance >= 0),
  fx_balance numeric(14,2) not null default 0 check (fx_balance >= 0),
  irr_balance bigint not null default 0 check (irr_balance >= 0),
  welcome_claimed boolean not null default false,
  updated_at timestamptz not null default now()
);

-- 3. جدول تراکنش‌های هدایا
create table if not exists public.gift_transactions (
  id bigint generated always as identity primary key,
  sender_id uuid references auth.users(id) on delete set null,
  post_id text not null,
  gift_title text not null,
  coins_spent bigint not null check (coins_spent > 0),
  pk_side text check (pk_side in ('left', 'right')),
  created_at timestamptz not null default now()
);

-- 4. فعال‌سازی RLS روی جداول حساس
alter table public.profiles enable row level security;
alter table public.wallets enable row level security;
alter table public.gift_transactions enable row level security;

-- سیاست‌های امنیتی: هر کاربر فقط پروفایل و کیف‌پول خودش را می‌بیند
drop policy if exists "profiles_select_all" on public.profiles;
create policy "profiles_select_all" on public.profiles for select using (true);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

drop policy if exists "wallets_select_own" on public.wallets;
create policy "wallets_select_own" on public.wallets for select using (auth.uid() = user_id);

drop policy if exists "gifts_select_all" on public.gift_transactions;
create policy "gifts_select_all" on public.gift_transactions for select using (true);

-- 5. تابع امن دریافت پاداش ثبت‌نام (یک‌بار برای هر کاربر)
create or replace function public.claim_welcome_bonus()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_claimed boolean;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'message', 'ابتدا وارد حساب شوید.');
  end if;

  insert into public.wallets (user_id) values (v_uid) on conflict (user_id) do nothing;
  select welcome_claimed into v_claimed from public.wallets where user_id = v_uid for update;

  if v_claimed then
    return jsonb_build_object('ok', false, 'message', 'پاداش خوش‌آمدگویی قبلاً دریافت شده است.');
  end if;

  update public.wallets
     set coins = coins + 100,
         bonus_coins = bonus_coins + 100,
         welcome_claimed = true,
         updated_at = now()
   where user_id = v_uid;

  return jsonb_build_object('ok', true, 'message', '۱۰۰ سکه خوش‌آمدگویی اضافه شد.');
end;
$$;
