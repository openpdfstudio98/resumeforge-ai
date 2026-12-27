import { ArrowUpRight, CircleHelp, FileText, FolderOpen, LayoutDashboard, LayoutTemplate, ScanLine } from "lucide-react";
import type { ReactNode } from "react";
import { site, tipUrl, type NavKey } from "../lib/copy";
import { sisterSites } from "../lib/ats-guide";
import type { Locale } from "../lib/resume";
import { Ui } from "./ui-language";
import { LocaleLink } from "./locale-link";

const navIcons = {dashboard:LayoutDashboard,builder:FileText,templates:LayoutTemplate,ats:ScanLine,resumes:FolderOpen,help:CircleHelp};
const workspace = ["dashboard","builder","templates","ats","resumes","help"] as const;

export function Brand({locale}:{locale:Locale}) {
  return <a className="brand" href={`/${locale}`}><span className="brand-mark" aria-hidden="true"/><strong translate="no">Civora Resume</strong></a>;
}
export function Shell({locale,path,sidebar,children}:{locale:Locale;path:string;sidebar:boolean;children:ReactNode}) {
  const t=site[locale];
  const root=`/${locale}`;
  function link(key:NavKey) {
    return <a key={key} href={`${root}/${key}`} aria-current={path===key?"page":undefined}><Ui>{t.nav[key]}</Ui></a>;
  }
  return <>
    <a className="skip" href="#content"><Ui>{t.skip}</Ui></a>
    <header className="site-header">
      <div className="topbar"><Brand locale={locale}/>
        <nav aria-label={t.menu} className="top-nav">{(["templates","ats","career"] as const).map(link)}</nav>
        <div className="top-actions"><LocaleLink locale={locale} path={path}/>
        <a className="btn primary desktop-cta" href={`${root}/dashboard`}><Ui>{t.nav.dashboard}</Ui><ArrowUpRight size={16}/></a></div>
      </div>
      <nav className="mobile-nav" aria-label={t.workspace}>{workspace.map(link)}</nav>
    </header>
    {sidebar?<div className="app-shell"><aside className="sidebar"><div className="eyebrow"><Ui>{t.workspace}</Ui></div><nav aria-label={t.workspace}>{workspace.map(key=>{
      const Icon=navIcons[key];
      return <a href={`${root}/${key}`} key={key} aria-current={path===key?"page":undefined}><Icon size={18}/><Ui>{t.nav[key]}</Ui></a>;
    })}</nav><p><Ui>{t.local}</Ui></p></aside><main id="content" className="workspace">{children}</main></div>
      :<main id="content">{children}</main>}
    <footer className="site-footer"><div className="footer-inner sf-wrap">
      <div className="sf-brand"><Brand locale={locale}/><p><Ui>{t.tagline}</Ui></p></div>
      <div className="sf-grid">
        <nav className="sf-col" aria-label={t.resumeTools}><h2 className="sf-head"><Ui>{t.resumeTools}</Ui></h2><ul>{(["builder","templates","ats","resumes","dashboard"] as const).map(key=><li key={key}>{link(key)}</li>)}</ul></nav>
        <nav className="sf-col" aria-label={t.resources}><h2 className="sf-head"><Ui>{t.resources}</Ui></h2><ul>{(["help","career"] as const).map(key=><li key={key}>{link(key)}</li>)}</ul></nav>
        <nav className="sf-col" aria-label={t.company}><h2 className="sf-head"><Ui>{t.company}</Ui></h2><ul>{(["about","contact","privacy","terms"] as const).map(key=><li key={key}>{link(key)}</li>)}</ul></nav>
        <nav className="sf-col" aria-label={sisterSites[locale].label}><h2 className="sf-head"><Ui>{sisterSites[locale].label}</Ui></h2><ul>{sisterSites[locale].links.map(([name,href])=><li key={href}><a href={href} translate="no">{name}</a></li>)}</ul></nav>
      </div>
      <div className="sf-bottom"><span translate="no">© 2026 Kota Kilat Lab · {locale==="ms"?"Dibuat di Malaysia":"Made in Malaysia"}</span><a className="text-link" href={tipUrl} target="_blank" rel="noopener"><Ui>{t.tip}</Ui></a></div>
    </div></footer>
  </>;
}
