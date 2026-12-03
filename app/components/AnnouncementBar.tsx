import { christmasCollectionHref, isChristmasCampaignActive } from "../lib/seasonal";

export default function AnnouncementBar() {
  return <div className="fixed left-0 right-0 top-0 z-[60] flex h-[32px] items-center justify-center border-b border-ink/10 bg-white px-3 text-center font-poppins text-[10px] tracking-wide text-[#213448]">
    <span aria-hidden="true" className="mr-2 text-brand-strong">✦</span>
    {isChristmasCampaignActive()
      ? <a href={christmasCollectionHref} className="inline-flex h-full items-center gap-1 font-medium underline underline-offset-2">Conheça a coleção Natal Valutin <span aria-hidden="true">→</span></a>
      : "Descubra a coleção Valutin · atendimento pessoal em São Paulo"}
  </div>;
}
