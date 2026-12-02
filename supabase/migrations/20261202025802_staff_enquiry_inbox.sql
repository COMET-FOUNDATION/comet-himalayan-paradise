create schema if not exists chp_private;
revoke all on schema chp_private from public, anon, authenticated;

create table chp_private.enquiry_admins (email text primary key check (email = lower(email)));
alter table chp_private.enquiry_admins enable row level security;

-- Read the confirmed identity from Auth on every request. Membership is managed
-- outside the public API so removing an address revokes access immediately.
create function chp_private.is_enquiry_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.users u join chp_private.enquiry_admins a on lower(u.email) = a.email
    where u.id = (select auth.uid()) and u.email_confirmed_at is not null
      and not coalesce(u.is_anonymous, false)
  );
$$;
revoke all on function chp_private.is_enquiry_admin() from public, anon;
grant usage on schema chp_private to authenticated;
grant execute on function chp_private.is_enquiry_admin() to authenticated;

alter table public.website_enquiries
  add column follow_up_status text not null default 'New' check (follow_up_status in ('New','Contacted','Closed')),
  add column staff_note text not null default '' check (length(staff_note) <= 4000),
  add column revision integer not null default 0;
create policy staff_read on public.website_enquiries for select to authenticated
  using ((select chp_private.is_enquiry_admin()));
create policy staff_update on public.website_enquiries for update to authenticated
  using ((select chp_private.is_enquiry_admin())) with check ((select chp_private.is_enquiry_admin()));
grant select on public.website_enquiries to authenticated;
grant update (follow_up_status, staff_note, revision) on public.website_enquiries to authenticated;
create index website_enquiries_received_idx on public.website_enquiries(received_at desc, reference);
-- This RPC exposes only whether the current authenticated user has inbox access.
create function public.chp_staff_access() returns boolean language sql stable security invoker
set search_path = '' as $$ select chp_private.is_enquiry_admin(); $$;
revoke all on function public.chp_staff_access() from public, anon;
grant execute on function public.chp_staff_access() to authenticated;

create function public.chp_staff_email_allowed(candidate text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from chp_private.enquiry_admins where email = lower(candidate));
$$;
revoke all on function public.chp_staff_email_allowed(text) from public, anon, authenticated;
grant execute on function public.chp_staff_email_allowed(text) to service_role;
