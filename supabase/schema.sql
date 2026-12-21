-- 월평동 교육장 맛집 노트 (Wolpyeong Eats)
-- Supabase SQL Editor에 전체를 붙여 넣고 실행하세요.
-- 여러 번 실행해도 테이블·정책·시드가 중복되지 않도록 작성했습니다.

create extension if not exists "pgcrypto";

create table if not exists public.restaurants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  zone text not null check (zone in ('북쪽', '남쪽')),
  category text not null,
  address text not null,
  signature_menu text not null,
  price integer not null check (price >= 0),
  hours text,
  break_time text,
  rating numeric(2,1) default 4.5,
  memo text,
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create unique index if not exists restaurants_name_key on public.restaurants (name);

create or replace function public.set_restaurants_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists restaurants_set_updated_at on public.restaurants;
create trigger restaurants_set_updated_at
before update on public.restaurants
for each row
execute procedure public.set_restaurants_updated_at();

alter table public.restaurants enable row level security;

drop policy if exists "Public read restaurants" on public.restaurants;
create policy "Public read restaurants"
  on public.restaurants
  for select
  using (true);

drop policy if exists "Authenticated insert restaurants" on public.restaurants;
create policy "Authenticated insert restaurants"
  on public.restaurants
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated update restaurants" on public.restaurants;
create policy "Authenticated update restaurants"
  on public.restaurants
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated delete restaurants" on public.restaurants;
create policy "Authenticated delete restaurants"
  on public.restaurants
  for delete
  to authenticated
  using (true);

grant usage on schema public to anon, authenticated;
grant select on public.restaurants to anon, authenticated;
grant insert, update, delete on public.restaurants to authenticated;

insert into public.restaurants
  (name, zone, category, address, signature_menu, price, hours, break_time, rating, memo)
values
  ('조풍연실비집', '북쪽', '한식/국밥', '한밭대로570번길 32', '소머리국밥', 12000, '24시간', '없음', 4.6, '매운김치가 소량 나옴, 든든한 한 끼'),
  ('동해수산', '북쪽', '한식/해물', '한밭대로570번길 26', '점심특선 알탕', 9000, '점심특선 운영 (일요일 휴무)', '없음', 4.5, '네이버지도 옛 이름 동해바다, 생선구이 1인 13,000원(고등어)'),
  ('탄방골참순대', '북쪽', '한식/국밥', '한밭대로570번길 38', '순대국밥', 8000, '10:00~22:00', '없음', 4.5, '국밥류 가격 통일, 곱빼기 +2,000원'),
  ('묵은정칼국수&수제비', '북쪽', '면/분식', '월평로37번길 18', '민물새우칼국수', 8000, '11:00~21:00', '16:00~17:00', 4.6, '수제비도 8,000원, 저녁 8시 이후 재료 소진 조기마감 가능'),
  ('대왕성', '남쪽', '중식', '월평로 65', '우동', 11000, '24시간', '없음', 4.8, '기본기 탄탄 강추, 혼밥하기 좋음'),
  ('조마루감자탕', '남쪽', '한식/국밥', '월평로 64', '뼈다귀해장국', 10500, '24시간', '없음', 4.4, '24시간 영업, 든든한 해장국'),
  ('소반', '남쪽', '일식/덮밥', '월평중로 3', '연어장덮밥', 12500, '11:30~20:30 (일요일 휴무)', '15:00~17:30', 4.7, '간장 덮밥 전문, 먹기 전 사장님 설명 꼭 듣기'),
  ('일품양평해장국', '남쪽', '한식/국밥', '월평로 40', '양평해장국', 10000, '10:00~23:00', '없음', 4.5, '깔끔한 양평해장국'),
  ('충남칼국수', '남쪽', '면/분식', '월평중로13번길 9-6', '알곤이칼국수', 12000, '10:30~23:00', '15:00~17:00', 4.6, '요청 시 면을 밥으로 대체 가능'),
  ('헬로케밥', '남쪽', '양식/기타', '월평서로6번길 73', '소고기케밥', 9200, '12:00~24:00', '없음', 4.5, '빠르고 간편한 혼밥 케밥')
on conflict (name) do nothing;
