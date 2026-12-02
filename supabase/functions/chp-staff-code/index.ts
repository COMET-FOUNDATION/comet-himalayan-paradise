// The public website calls this gateway to request a Supabase Auth login email.
// Return the same result for unlisted addresses to keep staff membership private.
Deno.serve(async request => {
  const quiet = () => Response.json({ requested: true });
  if (request.method !== "POST") return new Response(null,{status:405});
  if (Number(request.headers.get("content-length")) > 1000) return new Response(null,{status:413});
  const email = (await request.json().catch(()=>null))?.email;
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return quiet();
  const base=Deno.env.get("SUPABASE_URL")!;
  const key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const allowed=await fetch(base+"/rest/v1/rpc/chp_staff_email_allowed", {
    method:"POST",headers:{apikey:key,Authorization:"Bearer "+key,"Content-Type":"application/json"},
    body:JSON.stringify({candidate:email}),
  });
  if (!allowed.ok) return new Response(null,{status:503});
  if (await allowed.json()!==true) return quiet();
  const target = new URL(base+"/auth/v1/otp");
  target.searchParams.set("redirect_to","https://www.thehimalayancamp.com/staff");
  const sent=await fetch(target,{
    method:"POST",headers:{apikey:Deno.env.get("SUPABASE_ANON_KEY")!,"Content-Type":"application/json"},
    body:JSON.stringify({email,create_user:true}),
  });
  if (!sent.ok) return new Response(null,{status:sent.status===429?429:503});
  return quiet();
});
