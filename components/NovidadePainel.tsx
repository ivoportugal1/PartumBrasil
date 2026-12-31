"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { SimpleProduct } from "@/lib/products";
import AddToCartButton from "./AddToCartButton";
import { IconArrowRight, IconCheck } from "./icons";

export type Novidade = {
  marca: string;
  ca?: string;
  fundo: string;
  titulo: string;
  cor: string;
  texto: string;
  destaques: string[];
  fotos: { src: string; vista: string }[];
  tom: "escuro" | "claro";
  produto: SimpleProduct;
};

/* Painel de lançamento: a foto entra em cena quando o painel aparece na tela,
   acompanha o mouse e troca de ângulo pelas miniaturas. As animações ficam em
   app/globals.css (novidade-*) e respeitam prefers-reduced-motion. */
export default function NovidadePainel({ item }: { item: Novidade }) {
  const { marca, ca, fundo, titulo, cor, texto, destaques, fotos, tom, produto } = item;
  const [ativa, setAtiva] = useState(0);
  const [visivel, setVisivel] = useState(false);
  const palco = useRef<HTMLDivElement>(null);
  const href = `/produtos/${produto.category}/${produto.slug}`;

  useEffect(() => {
    const el = palco.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setVisivel(true);
        obs.disconnect();
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  function mover(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", String((e.clientX - r.left) / r.width - 0.5));
    e.currentTarget.style.setProperty("--my", String((e.clientY - r.top) / r.height - 0.5));
  }
  function soltar(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.style.setProperty("--mx", "0");
    e.currentTarget.style.setProperty("--my", "0");
  }

  return (
    <article className="flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-white">
      <div
        ref={palco}
        onPointerMove={mover}
        onPointerLeave={soltar}
        className={`novidade-palco relative h-[22rem] overflow-hidden sm:h-[28rem] ${
          tom === "escuro" ? "novidade-azul" : "novidade-claro"
        } ${visivel ? "novidade-entrou" : ""}`}
      >
        <span
          aria-hidden="true"
          className={`novidade-palavra absolute inset-x-0 top-5 select-none text-center font-display font-black leading-none tracking-tighter ${
            tom === "escuro" ? "text-white/25" : "text-accent/20"
          } ${fundo.length > 4 ? "text-[5rem] sm:text-[8.5rem] lg:text-[7rem] xl:text-[9.25rem]" : "text-[6.5rem] sm:text-[11rem] lg:text-[9rem] xl:text-[12rem]"}`}
        >
          {fundo}
        </span>

        <div className="novidade-foto absolute inset-x-6 bottom-20 top-12 sm:inset-x-12 sm:bottom-24 sm:top-16">
          {fotos.map((f, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={f.src}
              src={f.src}
              alt={i === ativa ? `${titulo} ${cor.toLowerCase()}, ${marca}, ${f.vista}` : ""}
              aria-hidden={i !== ativa}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-contain drop-shadow-[0_24px_22px_rgba(11,34,64,0.38)] transition-[opacity,transform] duration-500 ${
                i === ativa ? "opacity-100" : "translate-x-8 scale-95 opacity-0"
              }`}
            />
          ))}
        </div>

        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2" role="group" aria-label={`Fotos: ${titulo}`}>
          {fotos.map((f, i) => (
            <button
              key={f.src}
              type="button"
              onClick={() => setAtiva(i)}
              aria-label={`Ver ${f.vista}`}
              aria-pressed={i === ativa}
              className={`h-14 w-14 rounded-md border-2 bg-white p-1 transition-[border-color,opacity] ${
                i === ativa ? "border-ink" : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.src} alt="" loading="lazy" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          <span className="font-semibold text-accent">{marca}</span>
          <span className="text-muted">{cor}</span>
          {ca && <span className="rounded bg-sky px-2 py-0.5 text-xs font-semibold text-primary">CA {ca}</span>}
        </p>
        <h3 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">{titulo}</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">{texto}</p>
        <ul className="mb-7 mt-5 grid gap-x-5 gap-y-2.5 text-sm text-graphite sm:grid-cols-2">
          {destaques.map((d) => (
            <li key={d} className="flex items-start gap-2">
              <IconCheck size={16} className="mt-0.5 shrink-0 text-accent" /> {d}
            </li>
          ))}
        </ul>
        <div className="mt-auto grid gap-3 sm:grid-cols-[1fr_auto]">
          <AddToCartButton product={produto} large />
          <Link href={href} aria-label={`Ver detalhes: ${titulo}`} className="btn-secondary h-12">
            Ver detalhes <IconArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
