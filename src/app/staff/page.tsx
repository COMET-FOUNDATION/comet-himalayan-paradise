import Link from "next/link";
import { notFound } from "next/navigation";
import { isLiveSite } from "@/lib/liveSite";
import { cookies } from "next/headers";
import { LockKeyhole, ChevronDown, House, TentTree, Mountain, MapPinned } from "lucide-react";
import { lock, unlock } from "./actions";
import { panelRpc } from "./data";

export const metadata = { title: "Admin Panel", robots: { index: false, follow: false } };
type Value = string | number | boolean | null | Value[] | { [key: string]: Value };
type Enquiry = { reference: string; received_at: string; form_type: string; name: string; phone: string | null; email: string | null; details: Record<string, Value> };
type Feed = { total: number; today: number; week: number; categories: string[]; matches: number; items: Enquiry[] };
const bookings = [
  { id: "cottage", title: "Homestay Booking", icon: House },
  { id: "camp-bookings", title: "Holiday Camp Booking", icon: TentTree },
  { id: "trek-enquiries", title: "Treks and Trails Booking", icon: Mountain },
  { id: "plot", title: "Plot Booking", icon: MapPinned },
];
const labels: Record<string,string> = { query: "General enquiry", leads: "Website lead", journey: "Journey planner", dreamspace: "Dreamspace", gauseva: "Gau Seva", ...Object.fromEntries(bookings.map(item => [item.id, item.title])),
  photoIdType: "Photo ID at check-in", aadhaarLast4: "Aadhaar (last 4 digits)", childrenUnder5: "Children under 5",
  cottageType: "Cottage", "second-home": "Second home" };
function label(key: string) {
  const words = key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[-_]/g, " ");
  return labels[key] || words.charAt(0).toUpperCase() + words.slice(1);
}
function Answer({ value }: { value: Value }) {
  if (value === null || value === "") return <span>—</span>;
  if (Array.isArray(value)) return <ul className="list-disc pl-5">{value.map((v,i)=><li key={i}><Answer value={v}/></li>)}</ul>;
  if (typeof value === "object") return <dl className="space-y-2">{Object.entries(value).map(([k,v])=><div key={k}><dt className="font-medium text-slate-500">{label(k)}</dt><dd><Answer value={v}/></dd></div>)}</dl>;
  return <span className="whitespace-pre-wrap break-words">{typeof value === "boolean" ? (value ? "Yes" : "No") : value}</span>;
}
const stamp = new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit",timeZone:"Asia/Kolkata"});
const notices: Record<string,string> = { denied:"That access code didn’t match. Try again.", limited:"Too many attempts. Try again in five minutes.", unavailable:"The panel is temporarily unavailable. Please try again." };
const button = "rounded-lg bg-emerald-900 px-5 py-2.5 font-semibold text-white hover:bg-emerald-800";
function pageUrl(category: string, page: number) { return "/staff?" + new URLSearchParams({ category, page:String(page) }); }
export default async function Panel({searchParams}:{searchParams:Promise<{notice?:string;page?:string;category?:string;view?:string}>}) {
  if (!(await isLiveSite())) notFound();
  const params = await searchParams;
  const openFeedback = params.view === "feedback";
  const page = Math.min(100000000, Math.max(1, Math.floor(Number(params.page) || 1)));
  const category = typeof params.category === "string" ? params.category.slice(0,80) : "";
  const selected = bookings.find(item => item.id === category);
  const ticket = (await cookies()).get("chp_panel")?.value;
  let feed: Feed | null = null;
  let notice = notices[params.notice || ""];
  if (ticket) {
    try { feed = await panelRpc<Feed|null>("feed",{ticket,page_number:page,category}); }
    catch { notice = notices.unavailable; }
  }
  if (!feed) return <main className="bg-slate-50 px-5 pb-24 pt-36"><section className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
    <LockKeyhole aria-hidden className="mb-5 text-emerald-800"/><h1 className="text-3xl font-semibold text-slate-900">Admin Panel</h1>
    <p className="mt-2 text-slate-600">Enter your access code to view {openFeedback ? "guest feedback" : "customer enquiries"}.</p>
    <form action={unlock} className="mt-7 grid gap-3"><label htmlFor="code" className="text-sm font-semibold">Access code</label><input id="code" name="code" type="password" autoComplete="current-password" maxLength={72} required className="rounded-lg border border-slate-300 p-3"/>
    {openFeedback && <input type="hidden" name="view" value="feedback" />}
    {notice && <p role="alert" className="text-sm text-red-700">{notice}</p>}<button className={button}>Open panel</button></form></section></main>;
  return <main className="min-h-screen bg-slate-50 px-4 pb-20 pt-32 text-slate-900"><div className="mx-auto max-w-5xl">
    <header className="flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-3xl font-semibold">Admin Panel</h1><p className="mt-1 text-slate-600">Customer enquiries and booking requests</p></div><form action={lock}><button className="rounded-lg border bg-white px-4 py-2">Lock panel</button></form></header>
    <Link href="/staff/feedback" className="mt-6 flex items-center justify-between rounded-xl border border-emerald-900/15 bg-emerald-50 p-4 font-semibold text-chp-forest hover:bg-emerald-100">
      Guest feedback <span className="text-sm">View messages →</span>
    </Link>
    <nav aria-label="Booking categories" className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">
      {bookings.map(({ id, title, icon: Icon }) => (
        <Link key={id} href={pageUrl(id, 1)} aria-current={id === category ? "page" : undefined}
          className="flex flex-col items-start gap-3 rounded-xl border border-stone-200 bg-white p-4 text-sm font-semibold text-chp-forest hover:border-green-800 aria-[current=page]:bg-chp-forest aria-[current=page]:text-white">
          <Icon size={22} aria-hidden />{title}
        </Link>
      ))}
    </nav>
    <dl className="my-7 grid grid-cols-3 gap-2 sm:gap-4">{[["All submissions",feed.total],["Today · IST",feed.today],["Last 7 days",feed.week]].map(([k,v])=><div key={k} className="rounded-xl border border-slate-200 bg-white p-3 sm:p-5"><dt className="text-xs text-slate-600 sm:text-sm">{k}</dt><dd className="mt-1 text-2xl font-semibold text-emerald-900">{v}</dd></div>)}</dl>
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white"><div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 p-5"><h2 className="text-xl font-semibold">{selected?.title || "Latest enquiries"}</h2>
      {category && <Link href="/staff" className="text-sm font-medium text-green-900 underline underline-offset-4">All enquiries</Link>}<form action="/staff" className="flex flex-wrap gap-2"><select key={category} name="category" aria-label="Form type" defaultValue={category} className="rounded-lg border border-slate-300 p-2 text-sm"><option value="">All forms</option>{Array.from(new Set([...bookings.map(item => item.id), ...feed.categories])).map(c=><option key={c} value={c}>{label(c)}</option>)}</select><button className="rounded-lg bg-slate-100 px-3 text-sm font-medium">Apply / refresh</button></form></div>
    {feed.items.map(e=><details key={e.reference} className="group border-b border-slate-100"><summary className="flex cursor-pointer list-none items-center gap-3 p-5 hover:bg-slate-50"><div className="min-w-0 flex-1"><strong className="block break-words">{e.name}</strong><span className="text-sm text-emerald-800">{label(e.form_type)}</span></div><time className="max-w-32 text-right text-xs text-slate-500" dateTime={e.received_at}>{stamp.format(new Date(e.received_at))} IST</time><ChevronDown size={16} className="shrink-0 group-open:rotate-180"/></summary>
    <div className="space-y-4 bg-slate-50 px-5 py-4 text-sm"><div className="flex flex-wrap gap-4 font-medium text-emerald-900">{e.email && <a className="break-all underline" href={"mailto:"+e.email}>{e.email}</a>}{e.phone && <a className="underline" href={"tel:"+e.phone.replace(/[^+\d]/g,"")}>{e.phone}</a>}</div><Answer value={Object.fromEntries(Object.entries(e.details).filter(([k])=>!["name","email","phone","idempotencyKey"].includes(k)))}/><p className="break-all text-xs text-slate-500">Reference {e.reference}</p></div></details>)}
    {!feed.items.length && <p className="p-6 text-slate-600">{selected && !feed.matches ? "No requests in this category yet." : "No submissions on this page."}</p>}
    <nav aria-label="Enquiry pages" className="flex items-center justify-between gap-4 p-5 text-sm"><span>{feed.matches} {feed.matches===1?"submission":"submissions"}</span><div className="flex gap-4">{page>1 && <Link href={pageUrl(category,page-1)}>Previous</Link>}{page*20<feed.matches && <Link href={pageUrl(category,page+1)}>Next</Link>}</div></nav></section>
  </div></main>;
}
