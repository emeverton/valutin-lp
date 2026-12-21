const productFraming = [
  { prefix: "/catalog/conjunto-body-shorts-lastex-pv26-27ge004bb-listras-vermelhas.png", className: "origin-[49%_center] scale-[1.06]" },
  { prefix: "/catalog/conjunto-body-shorts-lastex-pv26-27ge004bb-", className: "scale-[1.07]" },
  { prefix: "/catalog/shorts-lastex-laco-pv26-27ge014bb-", className: "scale-[0.97]" },
];

export function catalogImageClass(src: string, extra = "", category?: string) {
  // Preserve the source photo's colors; no blend/filter effect is applied.
  const framing = productFraming.find(({ prefix }) => src.startsWith(prefix))?.className;
  const babyShirt = src === "/catalog/camisa-jeans-manga-curta-azul-vlt-yb007ct.png" && /^bebe(?:-|$)/.test(category ?? "");
  return ["object-contain", framing, babyShirt && "scale-[0.97]", extra].filter(Boolean).join(" ");
}
