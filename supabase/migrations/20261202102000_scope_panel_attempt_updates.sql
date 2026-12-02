create or replace function public.chp_panel_unlock(code text) returns jsonb
language plpgsql security definer set search_path='' as $$
declare gate chp_dashboard.gate%rowtype; ticket text;
begin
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
