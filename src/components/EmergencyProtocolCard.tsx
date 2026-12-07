import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { metaFor } from "@/lib/protocolMeta";

type Props = { id: string; title: string; description: string; index?: number };

export const protocolTitle = (t: TFunction, id: string, fallback: string) =>
  t(`protocolTitles.${id.replace(/-/g, "")}`, { defaultValue: fallback });

export default function EmergencyProtocolCard({ id, title, description, index }: Props) {
  const { t } = useTranslation();
  const { icon: I, urgent } = metaFor(id);
  return (
    <Link href={`/emergency/${id}`} transition
      className="wipe reveal group flex flex-col gap-6 rounded-[22px] border border-border bg-card p-5 min-h-[208px]">
      <div className="flex items-start justify-between">
        <span className={`wipe-icon grid place-items-center w-12 h-12 rounded-2xl ${urgent ? "bg-primary/10 text-primary" : "bg-muted text-foreground"}`}
          style={{ viewTransitionName: `p-${id}` }}>
          <I className="w-6 h-6" />
        </span>
        <span className="flex items-center gap-2">
          {index !== undefined && <span className="wipe-muted tnum text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>}
          <ArrowUpRight className="wipe-arrow w-5 h-5" />
        </span>
      </div>
      <div className="mt-auto">
        <h3 className="font-display font-bold text-lg leading-tight">{protocolTitle(t, id, title)}</h3>
        <p className="wipe-muted mt-2 text-sm text-muted-foreground line-clamp-2">{t(`protocolDescriptions.${id.replace(/-/g, "")}`, { defaultValue: description })}</p>
      </div>
    </Link>
  );
}
