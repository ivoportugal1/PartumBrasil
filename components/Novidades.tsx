import Link from "next/link";
import { allProducts } from "@/lib/products";
import NovidadePainel, { type Novidade } from "./NovidadePainel";
import { IconArrowRight } from "./icons";

/* Lançamentos exibidos na home. codigo = imageCode do produto em
   lib/products-data.json. As fotos ficam em public/novidades, sem fundo, e a
   primeira de cada lista é a que abre no painel. */
const NOVIDADES: (Omit<Novidade, "produto"> & { codigo: string })[] = [
  {
    codigo: "E-LITE-BOPE",
    marca: "Guartelá",
    fundo: "BOPE",
    titulo: "Coturno E-Lite Bope",
    cor: "Preto",
    texto: "Coturno tático para patrulha, escalada rápida e operações de alta mobilidade.",
    destaques: ["Microfibra S1 com nylon técnico", "Língua em Cordura", "Solado de borracha costurado", "Forro de secagem rápida"],
    fotos: [
      { src: "/novidades/bope-1.webp", vista: "vista lateral" },
      { src: "/novidades/bope-2.webp", vista: "vista frontal" },
      { src: "/novidades/bope-3.webp", vista: "par visto de trás" },
      { src: "/novidades/bope-4.webp", vista: "solado" },
    ],
    tom: "escuro",
  },
  {
    codigo: "45509",
    marca: "Delta Plus",
    ca: "45509",
    fundo: "MACAÉ",
    titulo: "Bota Macaé",
    cor: "Preta",
    texto: "Bota de segurança em couro, com fechamento em velcro para calçar e ajustar rápido.",
    destaques: ["Bico de composite", "Fechamento em velcro", "Solado bidensidade", "Cabedal em couro"],
    fotos: [
      { src: "/novidades/macae-1.webp", vista: "vista frontal" },
      { src: "/novidades/macae-2.webp", vista: "vista lateral" },
      { src: "/novidades/macae-3.webp", vista: "par visto de trás" },
      { src: "/novidades/macae-4.webp", vista: "solado" },
    ],
    tom: "claro",
  },
];

export default function Novidades() {
  const itens = NOVIDADES.flatMap(({ codigo, ...n }) => {
    const produto = allProducts.find((p) => p.imageCode === codigo);
    return produto ? [{ ...n, produto }] : [];
  });

  return (
    <section id="novidades" className="overflow-hidden bg-ink py-20 lg:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl">
              Acabaram de chegar
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-white/75">
              Dois calçados novos no catálogo: o coturno tático da Guartelá e a bota de segurança da Delta Plus.
            </p>
          </div>
          <Link href="/produtos/calcados" className="btn-ghost-dark self-start md:self-auto">
            Ver todos os calçados <IconArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {itens.map((n) => (
            <NovidadePainel key={n.produto.id} item={n} />
          ))}
        </div>
      </div>
    </section>
  );
}
