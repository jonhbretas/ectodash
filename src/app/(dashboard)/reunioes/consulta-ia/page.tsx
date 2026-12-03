import Link from "next/link";
import { ArrowLeft, Search, Sparkles } from "lucide-react";
import PageContainer from "../../page-container";
import ConsultaAtasIA from "./consulta-atas-ia";

export const metadata = { title: "Consultar atas com IA — EctoDash" };

export default function ConsultaAtasIAPage() {
  return <PageContainer>
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <Link href="/reunioes" className="inline-flex min-h-11 items-center gap-2 self-start text-base font-medium text-[#28627B] hover:underline"><ArrowLeft size={18} aria-hidden="true" /> Voltar para atas</Link>
      <header className="space-y-2">
        <h1 className="flex items-center gap-2 text-3xl font-semibold text-zinc-900"><Sparkles size={28} aria-hidden="true" /> Consultar atas com IA</h1>
        <p className="text-base text-zinc-600">Faça uma pergunta sobre decisões, pessoas ou assuntos registrados. A resposta aponta as atas usadas como fonte.</p>
      </header>
      <ConsultaAtasIA />
      <Link href="/reunioes/consulta" className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-[#28627B] underline underline-offset-4"><Search size={16} aria-hidden="true" /> Usar filtros tradicionais</Link>
    </div>
  </PageContainer>;
}
