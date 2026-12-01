create table public.website_enquiries (
  reference uuid primary key default gen_random_uuid(),
  received_at timestamptz not null default now(),
  form_type text not null,
  request_id uuid not null,
  name text not null,
  email text,
  phone text,
  details jsonb not null check (jsonb_typeof(details) = 'object'),
  unique (form_type, request_id)
);
alter table public.website_enquiries enable row level security;
revoke all on public.website_enquiries from public, anon, authenticated;
grant select, insert on public.website_enquiries to service_role;

create function public.save_website_enquiry(
  source_form text, submission_id uuid, contact_name text,
  contact_email text, contact_phone text, form_details jsonb
) returns uuid language plpgsql security invoker set search_path = '' as $$
declare saved uuid;
begin
  insert into public.website_enquiries(form_type, request_id, name, email, phone, details)
  values (source_form, submission_id, contact_name, contact_email, contact_phone, form_details)
  on conflict (form_type, request_id) do nothing returning reference into saved;
  if saved is null then
    select reference into saved from public.website_enquiries
    where form_type = source_form and request_id = submission_id and details = form_details;
    if saved is null then raise sqlstate 'PT409' using message = 'Submission identifier already used'; end if;
  end if;
  return saved;
end;
$$;
revoke all on function public.save_website_enquiry(text,uuid,text,text,text,jsonb) from public, anon, authenticated;
grant execute on function public.save_website_enquiry(text,uuid,text,text,text,jsonb) to service_role;
