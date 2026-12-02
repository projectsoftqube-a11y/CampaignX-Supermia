import Script from "next/script";

const BOT_CODE = "DSVEDCS";

/**
 * SuperMIA chat widget.
 *
 * builder.js reads `window.botCode`, so the inline script that sets it runs
 * `afterInteractive`, and Next.js always runs that before any `lazyOnload` script.
 *
 * The widget itself loads `lazyOnload` (when the browser is idle after load).
 * It is a floating bubble that nobody needs in the first second, so it must not
 * compete with the hero for bandwidth or the main thread.
 */
export function SupermiaWidget() {
  return (
    <>
      <Script id="supermia-bot-code" strategy="afterInteractive">
        {`window.botCode = ${JSON.stringify(BOT_CODE)};`}
      </Script>
      <Script
        id="supermia-widget"
        src="https://alpha.supermia.ai/builder.js"
        data-bot-code={BOT_CODE}
        strategy="lazyOnload"
      />
    </>
  );
}
