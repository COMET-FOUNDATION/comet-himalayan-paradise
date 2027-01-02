import { redirect } from "next/navigation";

export default function Page() {
  return redirect("/business-opportunities?tab=growth");
}
