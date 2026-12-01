import { forwardEnquiry } from "@/lib/forwardEnquiry";

export function POST(request: Request) {
  return forwardEnquiry(request, "enquiries", 24_000);
}
