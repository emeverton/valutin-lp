import { redirect } from "next/navigation";
import { christmasCollectionHref, isChristmasCampaignActive } from "./lib/seasonal";

export const dynamic = "force-dynamic";

export default function Page() {
  if (isChristmasCampaignActive()) {
    redirect(christmasCollectionHref);
  }
  redirect("/catalogo/primavera-verao");
}
