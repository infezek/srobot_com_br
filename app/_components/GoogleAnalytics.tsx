import Script from "next/script";

const ID = "G-NF2HXMBTV3";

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
gtag('js', new Date());
gtag('config', '${ID}');`}
      </Script>
    </>
  );
}
