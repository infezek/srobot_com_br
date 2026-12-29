"use client";

import { useSyncExternalStore } from "react";
import { CHAVE_SEM_ANALISE, GA_DESATIVADO } from "@/lib/analise";
import s from "../site.module.css";

const EVENTO = "srobot-preferencia-analise";

function assinar(avisar: () => void) {
  window.addEventListener(EVENTO, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(EVENTO, avisar);
    window.removeEventListener("storage", avisar);
  };
}

function lerDesativado() {
  try {
    return localStorage.getItem(CHAVE_SEM_ANALISE) === "1";
  } catch {
    return false;
  }
}

export function PreferenciaAnalise() {
  const desativado = useSyncExternalStore(assinar, lerDesativado, () => false);

  function alternar() {
    try {
      if (desativado) localStorage.removeItem(CHAVE_SEM_ANALISE);
      else localStorage.setItem(CHAVE_SEM_ANALISE, "1");
    } catch {
      return;
    }
    Object.assign(window, { [GA_DESATIVADO]: !desativado });
    window.dispatchEvent(new Event(EVENTO));
  }

  return (
    <div className={s.preferencia}>
      <p role="status">
        Neste navegador, o Google Analytics está{" "}
        <strong>{desativado ? "desativado" : "ativado"}</strong>.
      </p>
      <p>
        <button type="button" onClick={alternar} className={s.botaoContorno}>
          {desativado ? "Ativar" : "Desativar"} Google Analytics
        </button>
      </p>
    </div>
  );
}
