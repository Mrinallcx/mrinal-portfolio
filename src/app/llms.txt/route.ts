import { buildLlmsTxt } from "@/content/profile";
import { getSiteUrl } from "@/lib/site";

export function GET(request: Request) {
  return new Response(buildLlmsTxt(getSiteUrl(request)), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
