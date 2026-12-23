import type { CompositionItem } from "./catalog-composition";
import sourceProducts from "./catalog.json";

type SourceProduct = (typeof sourceProducts)[number];
type EditablePiece<T> = T extends unknown ? Omit<T, "price" | "sizesByDepartment"> & { price: number | null; photoNote?: string; componentPrices?: CompositionItem[]; sizesByDepartment?: Partial<Record<string, string[]>>; babyPhoto?: string; stock?: Record<string, number> | null; collection?: "primavera-verao" | "geral"; sourceHandle?: string; linxSku?: string; linxSkus?: Record<string, string> } : never;
export type CatalogItem = EditablePiece<SourceProduct>;
type Piece = { suffix: string; title: string; imageIndices: number[]; babyPhoto?: string };

// Each distinct color/print gets its own catalog card. Photos listed together
// below are alternate views of that same piece, not selectable variants.
const piecesByProduct: Record<string, Piece[]> = {
  "bermuda-cargo-fleece-vlt-geni016ct": [
    { suffix: "vermelha", title: "Bermuda Cargo de Fleece — Vermelha", imageIndices: [0] },
    { suffix: "off-white", title: "Bermuda Cargo de Fleece — Off-white", imageIndices: [1] },
    { suffix: "cinza-mescla", title: "Bermuda Cargo de Fleece — Cinza Mescla", imageIndices: [2] },
  ],
  "macacao-curto-suedine-pv26-27dbela001bb": [
    { suffix: "cavalinhos-verde", title: "Macacão Curto de Suedine — Cavalinhos Verde", imageIndices: [0] },
    { suffix: "carrinhos-azul", title: "Macacão Curto de Suedine — Carrinhos Azul", imageIndices: [1] },
    { suffix: "girafa-verde", title: "Macacão Curto de Suedine — Girafa Verde", imageIndices: [2] },
    { suffix: "ursinho-azul", title: "Macacão Curto de Suedine — Ursinho Azul", imageIndices: [3] },
  ],
  "macacao-curto-suedine-pv26-27dbela002bb": [
    { suffix: "lacinhos", title: "Macacão Curto de Suedine Azul — Lacinhos", imageIndices: [0] },
    { suffix: "borboleta", title: "Macacão Curto de Suedine Azul — Borboleta", imageIndices: [1] },
    { suffix: "florzinhas-rosa", title: "Macacão Curto de Suedine Rosa — Florzinhas", imageIndices: [2] },
    { suffix: "borboleta-rosa", title: "Macacão Curto de Suedine Rosa — Borboleta", imageIndices: [3] },
  ],
  "polo-algodao-pima-pf045ct": [
    { suffix: "branca", title: "Polo de Algodão Pima — Branca", imageIndices: [0] },
    { suffix: "azul-marinho", title: "Polo de Algodão Pima — Azul-marinho", imageIndices: [1] },
  ],
  "vestido-malha-floral-vlt-geni015ct": [
    { suffix: "azul-marinho", title: "Vestido de Malha Floral — Azul-marinho", imageIndices: [0] },
    { suffix: "off-white", title: "Vestido de Malha Floral — Off-white", imageIndices: [1] },
  ],
  "vestido-tres-marias-vlt-geni015ct": [
    { suffix: "borboletas-azuis", title: "Vestido Três Marias — Borboletas Azuis", imageIndices: [0], babyPhoto: "/catalog/vestido-tres-marias-vlt-geni015ct-borboletas-azuis-bebe-gola-ajustada.png" },
    { suffix: "floral-pessego", title: "Vestido Três Marias — Floral Pêssego", imageIndices: [1], babyPhoto: "/catalog/vestido-tres-marias-vlt-geni015ct-floral-pessego-bebe.png" },
    { suffix: "floral-pink", title: "Vestido Três Marias — Floral Pink", imageIndices: [2], babyPhoto: "/catalog/vestido-tres-marias-vlt-geni015ct-floral-pink-bebe.png" },
  ],
  "conjunto-body-polo-shorts-pv26-27ge012bb": [
    { suffix: "rosa", title: "Conjunto Body Polo e Shorts — Rosa", imageIndices: [0] },
    { suffix: "azul-acinzentado", title: "Conjunto Body Polo e Shorts — Azul Acinzentado", imageIndices: [1] },
  ],
  "vestido-de-boneca-vlt-valoo2ac": [
    { suffix: "laise-laranja", title: "Vestido de Boneca — Laise Laranja", imageIndices: [0] },
    { suffix: "floral-colorido", title: "Vestido de Boneca — Floral Colorido", imageIndices: [1, 4] },
    { suffix: "floral-vermelho", title: "Vestido de Boneca — Floral Vermelho", imageIndices: [2, 5] },
    { suffix: "floral-amarelo", title: "Vestido de Boneca — Floral Amarelo", imageIndices: [3] },
  ],
  "pijama-short-elefantinho-vlt-maro34ct": [
    { suffix: "verde", title: "Pijama Short Elefantinho — Verde", imageIndices: [0] },
    { suffix: "azul-claro", title: "Pijama Short Elefantinho — Azul Claro", imageIndices: [1] },
    { suffix: "azul-marinho", title: "Pijama Short Elefantinho — Azul-marinho", imageIndices: [2] },
  ],
  "toalha-ultrasec-vlt-lb003ac": [
    { suffix: "rosa", title: "Toalha Ultrasec — Rosa", imageIndices: [0] },
    { suffix: "bege", title: "Toalha Ultrasec — Bege", imageIndices: [1] },
    { suffix: "azul", title: "Toalha Ultrasec — Azul", imageIndices: [2] },
  ],
  "camiseta-algodao": [
    { suffix: "veleiro-01", title: "Camiseta Algodão — Veleiro 1", imageIndices: [0, 9] },
    { suffix: "veleiro-02", title: "Camiseta Algodão — Veleiro 2", imageIndices: [1, 12] },
    { suffix: "motocross-01", title: "Camiseta Algodão — Motocross 1", imageIndices: [2, 11] },
    { suffix: "motocross-02", title: "Camiseta Algodão — Motocross 2", imageIndices: [3, 10] },
    { suffix: "carro-vintage-01", title: "Camiseta Algodão — Carro vintage 1", imageIndices: [4, 16] },
    { suffix: "carro-vintage-02", title: "Camiseta Algodão — Carro vintage 2", imageIndices: [5, 13] },
    { suffix: "fuscas", title: "Camiseta Algodão — Fuscas", imageIndices: [6, 14] },
    { suffix: "aviao-aquarela", title: "Camiseta Algodão — Avião aquarela", imageIndices: [7, 15] },
    { suffix: "esportes", title: "Camiseta Algodão — Esportes", imageIndices: [8] },
  ],
  "conjunto-laise": [
    { suffix: "rosa", title: "Conjunto Laise — Rosa", imageIndices: [0] },
    { suffix: "laranja", title: "Conjunto Laise — Laranja", imageIndices: [1] },
  ],
  "vestido-de-laise": [
    { suffix: "rosa", title: "Vestido de Laise — Rosa", imageIndices: [0, 1] },
    { suffix: "azul", title: "Vestido de Laise — Azul", imageIndices: [2, 3] },
  ],
  "vestido-listrado-algodao": [
    { suffix: "listrado-rosa", title: "Vestido Listrado Algodão — Rosa", imageIndices: [0, 1] },
    { suffix: "floral", title: "Vestido Algodão — Floral", imageIndices: [2] },
  ],
  "saia-algodao": [
    { suffix: "branca", title: "Saia Algodão — Branca", imageIndices: [0] },
    { suffix: "azul", title: "Saia Algodão — Azul", imageIndices: [1] },
    { suffix: "floral", title: "Saia Algodão — Floral", imageIndices: [2] },
  ],
  "macacao-tricoline": [
    { suffix: "listra-vermelha", title: "Macacão Tricoline — Listras Vermelhas", imageIndices: [0] },
    { suffix: "listra-sage", title: "Macacão Tricoline — Listras Sage", imageIndices: [1] },
    { suffix: "ursos", title: "Macacão Tricoline — Ursos", imageIndices: [2] },
  ],
  "macacao-fustao": [
    { suffix: "floral-rosa", title: "Jardineira Fustão — Floral Rosa", imageIndices: [0] },
    { suffix: "azul", title: "Jardineira Fustão — Azul", imageIndices: [1] },
  ],
  "conjunto-body-shorts": [
    { suffix: "xadrez-azul", title: "Conjunto Body e Shorts — Xadrez Azul", imageIndices: [0] },
    { suffix: "xadrez-rosa", title: "Conjunto Body e Shorts — Xadrez Rosa", imageIndices: [1] },
  ],
  "vestido-xadrez": [
    { suffix: "azul", title: "Vestido Xadrez — Azul", imageIndices: [0, 1] },
    { suffix: "rosa", title: "Vestido Xadrez — Rosa", imageIndices: [2] },
  ],
  "cardigan-bordado-mao": [
    { suffix: "bordado-azul", title: "Cardigan Bordado à Mão — Flores Azuis", imageIndices: [0, 1] },
    { suffix: "bordado-rosa", title: "Cardigan Bordado à Mão — Flores Rosas", imageIndices: [2, 3] },
  ],
  "bermuda-linho": [
    { suffix: "verde", title: "Bermuda de Linho — Verde", imageIndices: [0] },
    { suffix: "azul-marinho", title: "Bermuda de Linho — Azul-marinho", imageIndices: [1] },
    { suffix: "caqui", title: "Bermuda de Linho — Caqui", imageIndices: [2] },
  ],
  "shorts-algodao": [
    { suffix: "azul", title: "Shorts de Algodão — Azul", imageIndices: [0] },
    { suffix: "rosa", title: "Shorts de Algodão — Rosa", imageIndices: [1] },
  ],
  "vestido-laise-novidades": [
    { suffix: "branco", title: "Vestido de Laise — Branco", imageIndices: [0] },
    { suffix: "amarelo", title: "Vestido de Laise — Amarelo", imageIndices: [1] },
  ],
  "jardineira-curta": [
    { suffix: "branca", title: "Jardineira Curta — Branca", imageIndices: [0] },
    { suffix: "off-white", title: "Jardineira Curta — Off-white", imageIndices: [1] },
  ],
  "boneco-artesanal": [
    { suffix: "rosa", title: "Boneco Artesanal — Rosa", imageIndices: [0] },
    { suffix: "verde", title: "Boneco Artesanal — Verde", imageIndices: [1] },
    { suffix: "azul", title: "Boneco Artesanal — Azul", imageIndices: [2] },
  ],
};

export const catalogProducts: CatalogItem[] = sourceProducts.flatMap((product) => {
  const pieces = piecesByProduct[product.handle];
  if (!pieces) return [product as CatalogItem];

  return pieces.map((piece): CatalogItem => ({
    ...product,
    handle: `${product.handle}-${piece.suffix}`,
    sourceHandle: product.handle,
    babyPhoto: piece.babyPhoto,
    title: piece.title,
    colors: undefined,
    colorTitle: undefined,
    images: piece.imageIndices.map((index) => product.images[index]),
    displayImages: piece.imageIndices.map((index) => product.displayImages[index]),
    imageLabels: piece.imageIndices.map((index) => product.imageLabels[index]),
  }));
});
