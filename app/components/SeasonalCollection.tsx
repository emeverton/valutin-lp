import Image from "next/image";
import products from "../lib/catalog.json";
import type { CatalogItem } from "../lib/catalog-individual";
import { productHref } from "../lib/catalog-navigation";
import { getCatalogProducts } from "../lib/editor/catalog-store";
import type { seasonalCampaign } from "../lib/seasonal";
import CompositionPrices from "./CompositionPrices";

export default async function SeasonalCollection({ campaign }: { campaign: ReturnType<typeof seasonalCampaign> }) {
  const handles = campaign.productHandles ?? [products[0].handle, products[3].handle, products[6].handle];
  const catalog = campaign.babyProductHandles ? await getCatalogProducts() : [];
  const featured = handles
    .map(handle => catalog.find(product => product.handle === handle) ?? products.find(product => product.handle === handle))
    .filter((product): product is CatalogItem => Boolean(product));
  const featuredBabyPieces = (campaign.babyProductHandles ?? [])
    .map(handle => catalog.find(product => product.handle === handle))
    .filter((product): product is CatalogItem => Boolean(product));
  const babyLooks = [...featuredBabyPieces, ...featured.filter(product => product.category === "bebe")];
  const childLooks = featured.filter(product => product.category === "crianca");
  const childOutfits = campaign.childOutfits ?? [];
  const card = (product: CatalogItem, department: "bebe" | "crianca") => {
    const detail = product.title.includes("Bordado") ? product.displayImages[1] : undefined;
    const isMaternity = product.category === "maternidade";
    const departmentLabel = isMaternity ? "Maternidade" : department === "bebe" ? "Bebês" : "Crianças";
    return <a key={product.handle} href={productHref(product.handle, isMaternity || department === product.category ? undefined : department)} className="group block bg-white/80">
      <div className="relative aspect-[4/5] overflow-hidden bg-cream">
        <Image src={product.displayImages[0]} alt={product.title} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw" className="object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
        {detail && <div className="absolute bottom-3 right-3 h-24 w-20 overflow-hidden border-4 border-white bg-cream shadow-md">
          <Image src={detail} alt={product.imageLabels[1] || product.title} fill sizes="80px" className="object-cover" />
        </div>}
      </div>
      <div className="px-1 pb-5 pt-4">
        <p className="font-poppins text-[11px] uppercase tracking-[0.16em] text-brand-strong">{departmentLabel} · {product.title.includes("Bordado") ? "bordado em destaque" : "Natal Valutin"}</p>
        <h3 className="mt-2 font-playfair text-xl leading-snug text-ink sm:text-2xl">{product.title}</h3>
        {product.photoNote && <p className="mt-2 font-poppins text-xs text-ink/75">{product.photoNote}</p>}
        {product.componentPrices?.length ? <CompositionPrices items={product.componentPrices} /> : <p className="mt-2 font-poppins text-sm text-ink/75">{product.price === null ? "Preço sob consulta" : `${product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} · preço de referência`}</p>}
        <p className="mt-2 font-poppins text-xs leading-relaxed text-ink/60">Consulte tamanhos e disponibilidade com nossa equipe.</p>
      </div>
    </a>;
  };
  return <section className="bg-cream px-6 py-20 md:py-28">
    <div className="mx-auto max-w-6xl">
      <p className="font-poppins text-xs uppercase tracking-[0.2em] text-brand-strong">{campaign.label}</p>
      <h2 className="mt-4 max-w-3xl font-playfair text-4xl italic text-ink md:text-5xl">{campaign.title}</h2>
      <p className="mt-5 max-w-2xl font-poppins leading-relaxed text-ink/75">{campaign.body}</p>
      {babyLooks.length > 0 && <section className="mt-12" aria-label="Looks de Natal para bebês">
        <h3 className="mb-5 font-playfair text-3xl text-ink">Para bebês</h3>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{babyLooks.map(product => card(product, "bebe"))}</div>
      </section>}
      {(childOutfits.length > 0 || childLooks.length > 0) && <section className="mt-14" aria-label="Looks de Natal para crianças">
        <h3 className="mb-5 font-playfair text-3xl text-ink">Para crianças</h3>
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {childOutfits.map(outfit => <article key={outfit.slug} className="bg-white/80">
            <div className="relative aspect-[4/5] overflow-hidden bg-cream">
              <Image src={outfit.image} alt={outfit.title} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw" className="object-contain" />
            </div>
            <div className="px-1 pb-5 pt-4">
              <h4 className="font-playfair text-xl leading-snug text-ink sm:text-2xl">{outfit.title}</h4>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-poppins text-xs text-brand-strong">
                {outfit.pieces.map(piece => <a key={piece.handle} href={productHref(piece.handle, "crianca")} className="underline underline-offset-4">{piece.label}</a>)}
              </div>
            </div>
          </article>)}
          {childLooks.map(product => card(product, "crianca"))}
        </div>
      </section>}
      <p className="mt-10 font-poppins text-sm text-ink/65">Os preços seguem o cadastro do catálogo. Tamanhos e disponibilidade serão confirmados pela equipe Valutin.</p>
      <a href="/catalogo" className="mt-7 inline-flex rounded-full border border-brand px-7 py-3 font-poppins text-sm text-brand-strong hover:bg-brand-strong hover:text-white">Explorar o catálogo completo</a>
    </div>
  </section>;
}
