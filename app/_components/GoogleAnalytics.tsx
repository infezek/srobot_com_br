import Script from "next/script";
import { CHAVE_SEM_ANALISE, GA_DESATIVADO, GA_ID as ID } from "@/lib/analise";

/**
 * `lazyOnload` espera o navegador ficar livre e não disputa com a página.
 * O Tutor Bíblia usa `afterInteractive` porque redireciona para a loja em 500 ms.
 */
export function GoogleAnalytics({
  strategy = "lazyOnload",
}: {
  strategy?: "lazyOnload" | "afterInteractive";
}) {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${ID}`}
        strategy={strategy}
      />
      <Script id="google-analytics" strategy={strategy}>
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
try { window['${GA_DESATIVADO}'] = localStorage.getItem('${CHAVE_SEM_ANALISE}') === '1'; } catch (e) {}
gtag('js', new Date());
gtag('config', '${ID}');`}
      </Script>
    </>
  );
}
