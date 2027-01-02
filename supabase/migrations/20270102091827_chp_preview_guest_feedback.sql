-- Isolated from website_enquiries and the public testimonials list.
create table public.chp_preview_guest_feedback (
  request_id uuid primary key,
  received_at timestamptz not null default now(),
  full_name text not null check (char_length(btrim(full_name)) between 1 and 120),
  location text not null check (char_length(btrim(location)) between 1 and 120),
  message text not null check (char_length(btrim(message)) between 1 and 2000)
);

alter table public.chp_preview_guest_feedback enable row level security;
revoke all on public.chp_preview_guest_feedback from public, anon, authenticated, service_role;
grant select, insert on public.chp_preview_guest_feedback to service_role;
create policy "No browser access to preview feedback"
  on public.chp_preview_guest_feedback as restrictive for all to anon, authenticated
  using (false) with check (false);
create index chp_preview_feedback_recent
  on public.chp_preview_guest_feedback (received_at desc, request_id);
