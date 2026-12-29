import { christmasCollectionHref, isChristmasCampaignActive, isYearEndClosureNoticeActive } from "../lib/seasonal";

export default function AnnouncementBar({ showStoreClosure = false }: { showStoreClosure?: boolean }) {
  if (showStoreClosure && isYearEndClosureNoticeActive()) {
    return (
      <div className="fixed inset-x-0 top-0 z-[60] flex h-[32px] flex-col items-center justify-center bg-[#213448] px-3 text-center font-poppins text-sm font-semibold leading-[14px] text-white sm:flex-row sm:gap-2 sm:text-base sm:leading-tight">
        <span>Loja fechada de 30/12 a 03/01.</span>
        <strong>Voltamos em 04/01.</strong>
      </div>
    );
  }

  return <div className="fixed left-0 right-0 top-0 z-[60] flex h-[32px] items-center justify-center border-b border-ink/10 bg-white px-3 text-center font-poppins text-[10px] tracking-wide text-[#213448]">
    <span aria-hidden="true" className="mr-2 text-brand-strong">✦</span>
    {isChristmasCampaignActive()
      ? <a href={christmasCollectionHref} className="inline-flex h-full items-center gap-1 font-medium underline underline-offset-2">Conheça a coleção Natal Valutin <span aria-hidden="true">→</span></a>
      : "Descubra a coleção Valutin · atendimento pessoal em São Paulo"}
  </div>;
}
