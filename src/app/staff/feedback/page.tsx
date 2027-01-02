import Link from "next/link";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, MessageSquareText } from "lucide-react";
import { isLiveSite } from "@/lib/liveSite";
import { guestFeedback } from "@/lib/guestFeedback";
import { lock } from "../actions";

export const metadata = { title: "Guest feedback", robots: { index: false, follow: false } };

type Feedback = {
  request_id: string;
  full_name: string;
  location: string;
  message: string;
  received_at: string;
};
type Inbox = { items: Feedback[]; hasNext: boolean };

const stamp = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata",
});

async function readInbox(ticket: string, page: number): Promise<Inbox | "expired" | null> {
  try {
    const response = await guestFeedback("staff", JSON.stringify({ ticket, page }));
    if (response.status === 401) return "expired";
    if (!response.ok) return null;
    const result = await response.json();
    return Array.isArray(result.items) ? result : null;
  } catch {
    return null;
  }
}

export default async function GuestFeedbackInbox({ searchParams }: {
  searchParams: Promise<{ page?: string }>;
}) {
  if (!(await isLiveSite())) notFound();
  const ticket = (await cookies()).get("chp_panel")?.value;
  if (!ticket) redirect("/staff?view=feedback");
  const number = Number((await searchParams).page);
  const page = Number.isSafeInteger(number) && number > 0 && number <= 100000 ? number : 1;
  const inbox = await readInbox(ticket, page);
  if (inbox === "expired") redirect("/staff?view=feedback");

  return (
    <section className="mx-auto min-h-screen max-w-4xl px-5 pb-24 pt-32">
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-semibold text-chp-forest">
        <Link className="inline-flex items-center gap-2" href="/staff">
          <ArrowLeft size={16} aria-hidden /> Staff panel
        </Link>
        <form action={lock}><button className="rounded-lg border bg-white px-4 py-2">Lock panel</button></form>
      </div>
      <h1 className="mt-8 text-3xl font-bold text-chp-forest">Guest feedback</h1>
      <p className="mt-2 text-sm text-stone-600">Private messages from the CHP homepage. Times are in IST.</p>
      <div className="mt-6 space-y-4">
        {!inbox ? (
          <p role="alert">Feedback is temporarily unavailable. Please reload this page.</p>
        ) : inbox.items.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
            <MessageSquareText className="mx-auto mb-3 text-chp-forest" aria-hidden />
            {page === 1 ? "No guest feedback yet." : "No more messages."}
          </div>
        ) : inbox.items.map(item => (
          <article key={item.request_id} className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap justify-between gap-2">
              <div className="min-w-0 break-words">
                <h2 className="font-semibold text-chp-forest">{item.full_name}</h2>
                <p className="mt-1 text-sm text-stone-600">{item.location}</p>
              </div>
              <time className="text-sm text-stone-500" dateTime={item.received_at}>{stamp.format(new Date(item.received_at))}</time>
            </div>
            <p className="mt-4 whitespace-pre-wrap break-words border-t border-stone-100 pt-4 leading-relaxed">{item.message}</p>
          </article>
        ))}
      </div>
      <nav className="mt-6 flex justify-between text-sm font-semibold text-chp-forest" aria-label="Guest feedback pages">
        {page > 1 && <Link href={"/staff/feedback?page=" + (page - 1)}>Newer messages</Link>}
        {inbox?.hasNext && <Link className="ml-auto" href={"/staff/feedback?page=" + (page + 1)}>Older messages</Link>}
      </nav>
    </section>
  );
}
