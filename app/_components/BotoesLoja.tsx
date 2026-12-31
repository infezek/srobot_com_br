"use client";

import { useSyncExternalStore } from "react";
import s from "../site.module.css";

const PLAY_STORE =
  "https://play.google.com/store/apps/details?id=com.srobot.biblesmartai&safe=active";
const APP_STORE =
  "https://apps.apple.com/us/app/bible-ai-daily-verse/id6756612611";

const semMudanca = () => () => {};
const lerSistema = () => {
  if (/android/i.test(navigator.userAgent)) return "android";
  if (/iphone|ipad|ipod/i.test(navigator.userAgent)) return "ios";
  return "outro";
};

/** As duas lojas sempre aparecem. No iPhone, a App Store vem primeiro. */
export function BotoesLoja() {
  const sistema = useSyncExternalStore(semMudanca, lerSistema, () => "outro");
  const lojas = [
    { href: PLAY_STORE, nome: "Baixar na Play Store" },
    { href: APP_STORE, nome: "Baixar na App Store" },
  ];
  if (sistema === "ios") lojas.reverse();

  return (
    <div className={s.botoes}>
      {lojas.map((loja, i) => (
        <a
          key={loja.href}
          href={loja.href}
          className={i === 0 ? s.botao : s.botaoContorno}
        >
          {loja.nome}
        </a>
      ))}
    </div>
  );
}
