import type { Metadata } from "next";
import AnnouncementBar from "../../components/AnnouncementBar";
import Footer from "../../components/Footer";
import GtmSnippet from "../../components/GtmSnippet";
import Header from "../../components/Header";
import SeasonalCollection from "../../components/SeasonalCollection";
import SpringSummerHero from "../../components/SpringSummerHero";
import { getPublishedContent } from "../../lib/editor/store";
import { isChristmasCampaignActive, seasonalCampaign } from "../../lib/seasonal";

export const dynamic = "force-dynamic";

const pageUrl = "https://www.valutin.com.br/catalogo/natal-2026";

export const metadata: Metadata = {
  title: "Natal Valutin 2026 | O carinho também está no que vestimos",
  description: "Looks para bebês e crianças, com bordados e peças especiais para celebrar o Natal Valutin.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Natal Valutin 2026",
    description: "O carinho também está no que vestimos.",
    url: pageUrl,
    siteName: "Valutin",
    locale: "pt_BR",
    type: "website",
    images: ["/catalog/vestido-linho-pregas-vermelho-ange012ct.png"],
  },
};

export default async function NatalValutinPage() {
  const content = await getPublishedContent();

  return <>
    <a href="#main-content" className="skip-link">Pular para o conteúdo</a>
    <GtmSnippet />
    <AnnouncementBar showStoreClosure />
    <Header />
    <main id="main-content" tabIndex={-1} className="bg-white pt-[100px] lg:pt-[142px]">
      <SpringSummerHero
        content={{ ...content, heroCtaHref: "#destaques" }}
        christmasFirst
        christmasVideoEnabled={isChristmasCampaignActive()}
      />
      <div id="destaques" className="scroll-mt-36">
        <SeasonalCollection campaign={seasonalCampaign(new Date("2026-12-01T12:00:00-03:00"))} />
      </div>
    </main>
    <Footer />
  </>;
}
