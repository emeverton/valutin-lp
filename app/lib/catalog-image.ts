const productFraming = [
  { prefix: "/catalog/conjunto-body-shorts-lastex-pv26-27ge004bb-", className: "scale-[1.035]" },
  { prefix: "/catalog/shorts-lastex-laco-pv26-27ge014bb-", className: "scale-[0.97]" },
];

export function catalogImageClass(src: string, extra = "") {
  // Preserve the source photo's colors; no blend/filter effect is applied.
  const framing = productFraming.find(({ prefix }) => src.startsWith(prefix))?.className;
  return ["object-contain", framing, extra].filter(Boolean).join(" ");
}
