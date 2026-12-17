import { worldDotsSvg } from "@/components/features/world-dots";

// Built once into out/world-dots.svg (static export). Used as a CSS mask by PresenceMap.
export const dynamic = "force-static";

export function GET() {
  return new Response(worldDotsSvg(), {
    headers: { "Content-Type": "image/svg+xml" },
  });
}
