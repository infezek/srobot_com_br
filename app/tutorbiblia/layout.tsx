import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GoogleAnalytics } from "../_components/GoogleAnalytics";

export const metadata: Metadata = {
  title: "srobot - Tutor Bíblia",
  description:
    "Srobot é uma empresa focada no desenvolvimento de aplicativos inteligentes como o Tutor Bíblia, que auxilia no estudo das Escrituras.",
  keywords: ["Srobot", "Tutor Bíblia", "Estudo Bíblico", "Aplicativo Bíblia"],
  alternates: { canonical: "/tutorbiblia" },
};

export default function TutorBibliaLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      {children}
      <GoogleAnalytics strategy="afterInteractive" />
    </>
  );
}
