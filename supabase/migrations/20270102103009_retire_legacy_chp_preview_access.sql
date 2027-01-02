-- Old hosted copies do not send this release marker. Enforce it before reading
-- any data. The existing access code and expiring session checks are still required.
-- Apply only after the live web app and its feedback function send X-CHP-Site.
create or replace function public.chp_panel_unlock(code text) returns jsonb
language plpgsql security definer set search_path='' as $$
declare gate chp_dashboard.gate%rowtype; ticket text;
begin
  if (nullif(current_setting('request.headers', true), '')::jsonb ->> 'x-chp-site')
      is distinct from 'www.thehimalayancamp.com' then
    raise sqlstate 'PT403' using message = 'Use the staff panel at www.thehimalayancamp.com.';
  end if;
  select * into gate from chp_dashboard.gate where singleton for update;
  if not found then return '{"status":"unavailable"}'; end if;
  if gate.window_start <= now() - interval '5 minutes' then
    update chp_dashboard.gate set failures=0,window_start=now() where singleton;
    gate.failures := 0;
  end if;
  if gate.failures >= 20 then return '{"status":"limited"}'; end if;
  if code is null or octet_length(code) not between 1 and 72
    or extensions.crypt(code,gate.verifier) is distinct from gate.verifier then
    update chp_dashboard.gate set failures=failures+1 where singleton;
    return '{"status":"denied"}';
  end if;
  ticket := encode(extensions.gen_random_bytes(32),'hex');
  delete from chp_dashboard.sessions where expires <= now();
  insert into chp_dashboard.sessions values(extensions.digest(ticket,'sha256'),now()+interval '8 hours');
  return jsonb_build_object('status','ok','ticket',ticket);
end $$;
create or replace function public.chp_panel_lock(ticket text) returns void
language sql security definer set search_path='' as $$
  delete from chp_dashboard.sessions
  where nullif(current_setting('request.headers', true), '')::jsonb ->> 'x-chp-site' = 'www.thehimalayancamp.com'
    and digest=extensions.digest(ticket,'sha256')
$$;

create or replace function public.chp_panel_feed(ticket text, page_number integer default 1, category text default '') returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
  if (nullif(current_setting('request.headers', true), '')::jsonb ->> 'x-chp-site')
      is distinct from 'www.thehimalayancamp.com' then
    raise sqlstate 'PT403' using message = 'Use the staff panel at www.thehimalayancamp.com.';
  end if;
  if not exists(select from chp_dashboard.sessions where digest=extensions.digest(ticket,'sha256') and expires>now()) then return null; end if;
  return jsonb_build_object(
    'total',(select count(*) from public.website_enquiries),
    'today',(select count(*) from public.website_enquiries where received_at >= (date_trunc('day',now() at time zone 'Asia/Kolkata') at time zone 'Asia/Kolkata')),
    'week',(select count(*) from public.website_enquiries where received_at >= now()-interval '7 days'),
    'categories',(select coalesce(jsonb_agg(c order by c),'[]') from (select distinct form_type c from public.website_enquiries) t),
    'matches',(select count(*) from public.website_enquiries where category='' or form_type=category),
    'items',(select coalesce(jsonb_agg(to_jsonb(e) order by received_at desc, reference),'[]') from
      (select reference,received_at,form_type,name,email,phone,details - 'idempotencyKey' as details from public.website_enquiries
       where category='' or form_type=category order by received_at desc, reference limit 20 offset (greatest(page_number,1)::bigint-1)*20) e));
end $$;
