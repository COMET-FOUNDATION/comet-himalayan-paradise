import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, LockKeyhole } from "lucide-react";
import { requestCode, saveFollowUp, signIn, signOut } from "./actions";
import { api, forms, staffToken, statuses, type Enquiry } from "./data";
import { EmailLink } from "./EmailLink";

export const metadata: Metadata = {title:"Staff enquiries | CHP",robots:{index:false,follow:false}};
export const dynamic="force-dynamic";
const field="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm";
const button="rounded-lg bg-green-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800";
const time=new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZone:"Asia/Kolkata"});
const notices:Record<string,string>={slow:"Please wait a minute before requesting another code.",login:"Unable to verify access. Check your email and use the latest code.",delivery:"Email delivery is unavailable. Please try again later.",expired:"Please sign in again.",saved:"Follow-up saved.",invalid:"Check the follow-up details and try again.",conflict:"Unable to save. Refresh the enquiry and check for another staff member’s changes."};
function label(key:string) {return key.replace(/([a-z])([A-Z])/g,"$1 $2").replace(/[_-]/g," ").replace(/^./,s=>s.toUpperCase());}
function detail(value:unknown):React.ReactNode {
  if(value===null||value===undefined||value==="") return "—";
  if(typeof value==="boolean") return value?"Yes":"No";
  if(Array.isArray(value)) return <ul className="list-disc pl-5">{value.map((v,i)=><li key={i}>{detail(v)}</li>)}</ul>;
  if(typeof value==="object") return <dl className="grid gap-2">{Object.entries(value).map(([k,v])=><div key={k}><dt className="text-xs text-stone-500">{label(k)}</dt><dd>{detail(v)}</dd></div>)}</dl>;
  return String(value);
}

type Params = Record<string,string|string[]|undefined>;
export default async function Staff({searchParams}:{searchParams:Promise<Params>}) {
  const params=await searchParams;
  const get=(k:string)=>typeof params[k]==="string"?params[k] as string:"";
  const notice=notices[get("notice")];
  const token=await staffToken();
  if (!token) {
    const verify=get("step")==="verify";
    return <section className="mx-auto max-w-md px-5 pb-20 pt-32">
      <EmailLink/><div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
      <LockKeyhole className="mb-5 text-green-900" aria-hidden/><h1 className="text-3xl font-semibold">Staff login</h1>
      <p className="my-4 text-sm text-stone-600">{verify?"Copy the sign-in link from your email and paste it below, or enter the one-time code.":"Enter your approved CHP admin email to receive a sign-in email."}</p>
      {notice&&<p role="status" className="mb-4 text-sm text-amber-900">{notice}</p>}
      <form action={verify?signIn:requestCode} className="grid gap-4">
      <label>Admin email<input name="email" type="email" autoComplete="email" required className={field}/></label>
      {verify&&<label>Sign-in link or one-time code<input name="code" type="password" autoComplete="one-time-code" required maxLength={4000} className={field}/></label>}
      <button className={button}>{verify?"Sign in":"Send sign-in email"}</button></form>
      {verify&&<Link href="/staff" className="mt-4 block text-sm underline">Request another email</Link>}</div></section>;
  }
  const search=get("q").trim().slice(0,120),status=get("status"),form=get("form");
  const page=Math.max(1,Math.min(1000000,Number.parseInt(get("page"),10)||1));
  const query=new URLSearchParams({select:"reference,received_at,form_type,name,email,phone,details,follow_up_status,staff_note,revision",order:"received_at.desc,reference.asc",limit:"26",offset:String((page-1)*25)});
  if(statuses.includes(status)) query.set("follow_up_status","eq."+status);
  if(Object.hasOwn(forms,form)) query.set("form_type","eq."+form);
  if(search){
    const literal='"%'+search.replace(/[\\%"_*]/g,c=>"\\"+c)+'%"';
    query.set("or","("+["name","email","phone"].map(k=>k+".ilike."+literal).join(",")+")");
  }
  const res=await api("/rest/v1/website_enquiries?"+query,token);
  const rows:Enquiry[]=res.ok?await res.json():[];
  const href=(n:number)=>"/staff?"+new URLSearchParams({q:search,status,form,page:String(n)});
  return <section className="mx-auto max-w-5xl px-5 pb-20 pt-28">
    <header className="mb-6 flex items-center justify-between gap-4"><h1 className="text-3xl font-semibold tracking-tight">Customer enquiries</h1><form action={signOut}><button className="text-sm underline">Sign out</button></form></header>
    <form className="mb-5 grid items-end gap-3 rounded-xl border border-stone-200 bg-white p-4 sm:grid-cols-[2fr_1fr_1fr_auto]">
      <label>Search<input className={field} name="q" placeholder="Name, email or phone" defaultValue={search}/></label>
      <label>Status<select className={field} name="status" defaultValue={status}><option value="">All statuses</option>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
      <label>Form<select className={field} name="form" defaultValue={form}><option value="">All forms</option>{Object.entries(forms).map(([v,s])=><option key={v} value={v}>{s}</option>)}</select></label><button className={button}>Filter</button>
    </form>{notice&&<p role="status" className="mb-4 text-green-900">{notice}</p>}
    {!res.ok?<p role="alert">Unable to load enquiries. Please refresh to retry.</p>:!rows.length?<p className="py-8">No enquiries match this view.</p>:null}
    <div className="grid gap-3">{rows.slice(0,25).map(row=><details key={row.reference} className="rounded-xl border border-stone-200 bg-white p-5">
      <summary className="cursor-pointer"><span className="font-semibold">{row.name}</span><span className="ml-3 inline-block rounded-full bg-green-50 px-2 py-1 text-xs text-green-900">{row.follow_up_status}</span><span className="mt-1 block text-sm text-stone-600">{forms[row.form_type]||label(row.form_type)} · {time.format(new Date(row.received_at))} IST</span></summary>
      <div className="mt-4 flex flex-wrap gap-4 border-t pt-4">{row.phone&&<a className="inline-flex items-center gap-2 text-green-900 underline" href={"tel:"+row.phone.replace(/[^+\d]/g,"")}><Phone size={16}/>{row.phone}</a>}{row.email&&<a className="inline-flex items-center gap-2 break-all text-green-900 underline" href={"mailto:"+row.email}><Mail size={16}/>{row.email}</a>}</div>
      <div className="my-5 whitespace-pre-wrap break-words text-sm">{detail(Object.fromEntries(Object.entries(row.details).filter(([k])=>!["idempotencyKey","name","fullName","email","phone","mobile"].includes(k))))}</div>
      <form action={saveFollowUp} className="grid gap-3 border-t pt-4"><input type="hidden" name="reference" value={row.reference}/><input type="hidden" name="revision" value={row.revision}/>
      <label>Follow-up status<select name="status" className={field} defaultValue={row.follow_up_status}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
      <label>Private note<textarea name="note" className={field} defaultValue={row.staff_note} maxLength={4000} rows={2}/></label><button className={button+" justify-self-start"}>Save follow-up</button></form>
    </details>)}</div>
    <nav aria-label="Enquiry pages" className="mt-5 flex gap-5 text-sm">{page>1&&<Link href={href(page-1)}>Previous page</Link>}{rows.length>25&&<Link href={href(page+1)}>Next page</Link>}</nav>
  </section>;
}
