import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { locales, type Locale } from "../../lib/resume";
import { siteOrigin } from "../../lib/seo";
import { UiLanguage } from "../../components/ui-language";
import "../globals.css";

export const metadata:Metadata = {
  applicationName:"Civora Resume",
  other:{"google-adsense-account":"ca-pub-5858650167026791"},
  title:{default:"Civora Resume",template:"%s | Civora Resume"},
  metadataBase:siteOrigin() ? new URL(siteOrigin()!) : undefined,
  verification:{google:process.env.RESUMEFORGE_GOOGLE_VERIFICATION},
  icons:{icon:"/icon.svg"},
};
export const dynamicParams=false;
export function generateStaticParams() {
  return locales.map(locale=>({locale}));
}
export default async function Layout({children,params}:{children:ReactNode;params:Promise<{locale:string}>}) {
  const {locale}=await params;
  if(!locales.includes(locale as Locale)) notFound();
  return (
    <html lang={locale}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5858650167026791"
          crossOrigin="anonymous"
        />
        {/* Vercel Web Analytics: counts visitors on production. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};",
          }}
        />
        <script defer src="/_vercel/insights/script.js" />
      </head>
      <body>
        <UiLanguage locale={locale as Locale}>{children}</UiLanguage>
      </body>
    </html>
  );
}
