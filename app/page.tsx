import { redirect } from "next/navigation";
import { seasonalCampaign } from "./lib/seasonal";

export const dynamic = "force-dynamic";

export default function Page() {
  if (seasonalCampaign(new Date()).label === "NATAL VALUTIN") {
    redirect("/catalogo/natal-2026");
  }
  redirect("/catalogo/primavera-verao");
}
