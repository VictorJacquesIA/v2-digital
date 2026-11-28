import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Button } from "@/components/v2/ui";
import { Relatorio } from "@/components/v2/simulador";
import { lerDiagnosticoPublico } from "@/lib/simulador.functions";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/contact";
import symbolRed from "@/assets/ds/v2-symbol-red.svg";

const q = (token: string) =>
  queryOptions({ queryKey: ["diagnostico-publico", token], queryFn: () => lerDiagnosticoPublico({ data: { token } }) });

/** Título da aba, que o navegador usa como nome do arquivo ao salvar em PDF. */
function tituloDoArquivo(nome?: string | null): string {
  const limpo = (nome ?? "").replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim();
  return limpo ? `Diagnóstico rápido - ${limpo}` : "Diagnóstico rápido - V2 Digital";
}

export const Route = createFileRoute("/diagnostico/$token")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(q(params.token)),
  head: ({ loaderData }) => ({
    meta: [
      { title: tituloDoArquivo(loaderData?.relatorio.nome) },
      { name: "description", content: "Diagnóstico rápido do perfil no Google, feito pela V2 Digital." },
      { property: "og:title", content: tituloDoArquivo(loaderData?.relatorio.nome) },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Pagina,
});

function Pagina() {
  const { token } = Route.useParams();
  const { data } = useSuspenseQuery(q(token));

  if (!data) {
    return (
      <main className="leads-page">
        <span className="v2-overline site-overline">Diagnóstico V2 Digital</span>
        <h1 className="ds-h1">Link não encontrado.</h1>
        <p className="ds-body">Faça um diagnóstico novo no site ou fale com a V2.</p>
        <div className="leads-acoes">
          <Button href="/#diagnostico-form">Fazer o diagnóstico rápido grátis</Button>
          <Button variant="secondary" href={whatsappLink("Olá! Meu link de diagnóstico da V2 não abriu.")}>Falar com a V2 no WhatsApp</Button>
        </div>
      </main>
    );
  }

  function salvarPdf() {
    // O nome do arquivo sai do título da aba: garante o nome certo antes de abrir a impressão.
    document.title = tituloDoArquivo(data?.relatorio.nome);
    window.print();
  }

  return (
    <main className="leads-page diag-publico">
      <div className="diag-publico-topo sim-nao-imprimir">
        <a className="v2-header-link" href="/">← V2 Digital</a>
        <Button variant="secondary" size="sm" type="button" onClick={salvarPdf}>
          Salvar em PDF
        </Button>
      </div>

      {/* Só no PDF: cabeçalho com a marca */}
      <div className="diag-pdf-topo so-no-pdf">
        <img src={symbolRed} alt="V2 Digital" />
        <span>Diagnóstico rápido do perfil no Google</span>
      </div>

      <Relatorio r={data.relatorio} />

      {/* Só no PDF: próximo passo com o contato da V2 */}
      <div className="diag-pdf-contato so-no-pdf">
        <p className="diag-pdf-contato-titulo">Quer um plano para melhorar isso?</p>
        <p>
          Fale com a V2 no WhatsApp <strong>{WHATSAPP_DISPLAY}</strong> · <strong>v2digital.com.br</strong>
        </p>
        <p className="diag-pdf-contato-nota">
          Diagnóstico rápido feito com dados públicos do Google. A análise completa é feita junto com você.
        </p>
      </div>

      <p className="diag-publico-rodape">
        Diagnóstico rápido gerado pela V2 Digital com dados públicos do Google. Ele mostra uma primeira noção do perfil; a análise completa é feita junto com você.
      </p>
    </main>
  );
}
