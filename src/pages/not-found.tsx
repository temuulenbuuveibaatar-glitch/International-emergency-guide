import type { CSSProperties } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { useCountryName } from "@/lib/tx";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { useCountry } from "@/data/emergencyNumbers";

export default function NotFound() {
  const { t } = useTranslation();
  const cname = useCountryName();
  const country = useCountry();
  const first = country.nums[0];

  return (
    <section className="container mx-auto px-5 pt-10 md:pt-16">
      <p className="eyebrow text-primary fade-in">{t("v2.notFoundEyebrow", "Page not found")}</p>
      <h1 className="font-display font-extrabold uppercase leading-[0.85] tracking-tight text-[clamp(120px,28vw,360px)] mt-3">
        <span className="line-mask"><span>4<span className="text-primary">0</span>4</span></span>
      </h1>
      <p className="fade-in mt-6 max-w-xl text-lg text-muted-foreground" style={{ "--d": "250ms" } as CSSProperties}>
        {t("v2.notFoundBody", "This page does not exist or has moved. The guide is still here.")}
      </p>

      <div className="fade-in mt-8 flex flex-wrap gap-3" style={{ "--d": "350ms" } as CSSProperties}>
        <Link href="/" transition className="press group inline-flex items-center gap-3 h-14 pl-6 pr-2 rounded-full bg-foreground text-background font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          {t("v2.notFoundHome", "Back to home")}
          <span className="grid place-items-center w-10 h-10 rounded-full bg-primary text-white transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"><ArrowRight className="w-5 h-5" /></span>
        </Link>
        <Link href="/emergency" transition className="press inline-flex items-center gap-2 h-14 px-6 rounded-full border border-border font-semibold hover:border-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          {t("home.emergencyButton", "Emergency Protocols")}<ArrowUpRight className="w-5 h-5" />
        </Link>
      </div>

      <a href={`tel:${first.number.replace(/[\s-]/g, "")}`}
        className="fade-in press mt-12 flex items-center gap-4 max-w-xl rounded-2xl border border-primary/40 bg-primary/5 p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        style={{ "--d": "450ms" } as CSSProperties}>
        <span className="sonar grid place-items-center w-12 h-12 rounded-full bg-primary text-primary-foreground shrink-0"><Phone className="w-5 h-5" /></span>
        <span>
          <span className="block font-semibold">{t("v2.notFoundEmergency", "If this is an emergency, call now.")}</span>
          <span className="block text-sm text-muted-foreground">
            {cname(country)}: <b className="font-display tnum text-lg text-foreground">{first.number}</b>
          </span>
        </span>
      </a>
    </section>
  );
}
