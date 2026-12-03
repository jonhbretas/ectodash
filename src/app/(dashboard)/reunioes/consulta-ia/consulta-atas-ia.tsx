"use client";

import { useState, useTransition, type FormEvent } from "react";
import Link from "next/link";
import { LoaderCircle, Send, Sparkles } from "lucide-react";
import { consultarAtasComIA } from "./actions";

export default function ConsultaAtasIA() {
  const [pergunta, setPergunta] = useState("");
  const [resposta, setResposta] = useState<Awaited<ReturnType<typeof consultarAtasComIA>> | null>(null);
  const [pending, startTransition] = useTransition();

  function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const atual = pergunta.trim();
    if (atual.length < 3 || pending) return;
    startTransition(async () => setResposta(await consultarAtasComIA(atual)));
  }

  return <div className="space-y-5">
    <form onSubmit={enviar} className="space-y-4 rounded-2xl bg-white p-5 ring-1 ring-zinc-200/60 sm:p-6">
      <label htmlFor="pergunta-ata" className="block text-sm font-medium text-zinc-800">O que você quer encontrar?</label>
      <textarea id="pergunta-ata" value={pergunta} onChange={(event) => setPergunta(event.target.value)} maxLength={500} rows={3} placeholder="Ex.: O que foi decidido sobre o calendário de eventos?" className="w-full resize-y rounded-xl border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-900 placeholder:text-zinc-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2195B9]" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-zinc-500">A consulta usa GPT-6 Luna com raciocínio baixo.</span>
        <button type="submit" disabled={pending || pergunta.trim().length < 3} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#2195B9] px-5 text-base font-semibold text-white hover:bg-[#28627B] disabled:cursor-not-allowed disabled:opacity-50">
          {pending ? <LoaderCircle size={18} className="animate-spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
          {pending ? "Consultando atas…" : "Perguntar"}
        </button>
      </div>
    </form>
    {resposta && (resposta.ok ? <section aria-live="polite" className="space-y-4 rounded-2xl bg-white p-5 ring-1 ring-zinc-200/60 sm:p-6">
      <h2 className="flex items-center gap-2 text-lg font-semibold text-zinc-900"><Sparkles size={18} className="text-[#2195B9]" aria-hidden="true" /> Resposta</h2>
      <p className="whitespace-pre-wrap text-base leading-relaxed text-zinc-800">{resposta.resposta}</p>
      {resposta.atas.length > 0 && <div className="space-y-2 border-t border-zinc-100 pt-4">
        <h3 className="text-sm font-semibold text-zinc-700">Atas consultadas</h3>
        <ul className="space-y-2">{resposta.atas.map((ata) => <li key={ata.id}><Link href={`/reunioes/${ata.id}`} className="text-sm font-medium text-[#28627B] underline underline-offset-4 hover:text-[#2195B9]">{ata.titulo} · {ata.data_reuniao.split("-").reverse().join("/")}</Link></li>)}</ul>
      </div>}
      <p className="text-xs text-zinc-500">Confira a ata original para validar os detalhes.</p>
    </section> : <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{resposta.message}</p>)}
  </div>;
}
