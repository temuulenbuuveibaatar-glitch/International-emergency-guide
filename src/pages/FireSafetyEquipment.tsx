import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { useTx } from "@/lib/tx";
import { useCountryName } from "@/lib/tx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Info, AlertTriangle, CheckCircle2, DoorOpen, Ban, Phone, FireExtinguisher, ArrowRight } from "lucide-react";
import { useCountry, kindLabel } from "@/data/emergencyNumbers";

interface EquipmentItem {
  id: string;
  name: string;
  description: string;
  useCases: string[];
  maintenanceTips: string[];
  safetyTips: string[];
}

// Plain guidance only: no figures that cannot be traced to a source.
const equipmentItems: EquipmentItem[] = [
  {
    id: "extinguisher",
    name: "Fire extinguishers",
    description: "Portable devices for putting out small fires by releasing an agent that removes heat, oxygen or the chemical reaction that keeps a fire burning. Each extinguisher is rated for certain types of fire.",
    useCases: [
      "A small fire that is not spreading, with a clear exit behind you",
      "Matching the extinguisher type to what is burning (see the classes above)",
      "Keeping one near the kitchen, garage and workshop",
    ],
    maintenanceTips: [
      "Check the pressure gauge and look for damage regularly",
      "Have it serviced as the manufacturer or local rules require",
      "Recharge or replace it after any use, even a short one",
      "Keep it visible, mounted and free of obstructions",
    ],
    safetyTips: [
      "Only fight small, contained fires. If in doubt, get out",
      "Keep your back to an exit so you can leave quickly",
      "Use the PASS technique: Pull, Aim, Squeeze, Sweep",
      "If the fire grows or smoke fills the room, leave immediately and call",
    ],
  },
  {
    id: "alarms",
    name: "Smoke alarms",
    description: "Devices that sound an early warning when they detect smoke, giving people time to get out, including while they are asleep.",
    useCases: [
      "Every level of the home",
      "Inside each bedroom and outside sleeping areas",
      "Workplaces as part of the building's fire alarm system",
    ],
    maintenanceTips: [
      "Press the test button monthly",
      "Replace batteries as the manufacturer recommends, or when it chirps",
      "Replace the whole unit by the date the manufacturer gives",
      "Never paint over or cover an alarm",
    ],
    safetyTips: [
      "Interconnected alarms let everyone hear a warning from any room",
      "Alarms with strobe lights or bed shakers are available for people who are deaf or hard of hearing",
      "Never remove the battery to stop nuisance alarms. Move the alarm or fix the cause instead",
      "When an alarm sounds, get out, stay out and call the fire service from outside",
    ],
  },
  {
    id: "sprinklers",
    name: "Sprinkler systems",
    description: "Automatic systems that release water when heat from a fire activates a sprinkler head, acting on the fire where it starts.",
    useCases: [
      "Homes, apartment buildings and hotels",
      "Offices, shops and other commercial buildings",
      "Buildings where evacuation is slow or difficult",
    ],
    maintenanceTips: [
      "Have the system inspected by a qualified professional",
      "Never paint, cover or hang anything from sprinkler heads or pipes",
      "Keep the main water valve open and accessible",
    ],
    safetyTips: [
      "Usually only the heads near the fire activate, not the whole system",
      "Keep storage well clear of sprinkler heads so the spray is not blocked",
      "Report leaking or damaged heads straight away",
      "A sprinkler going off still means: get out and call",
    ],
  },
  {
    id: "blankets",
    name: "Fire blankets",
    description: "Sheets of fire-resistant material used to smother a small fire, such as a pan fire, or to wrap a person whose clothes are on fire.",
    useCases: [
      "A small fire in a pan of cooking oil",
      "Wrapping a person whose clothing is on fire",
      "Small fires in labs and workshops",
    ],
    maintenanceTips: [
      "Mount it on a wall near the cooker, away from the hob",
      "Check that the container is intact and the pull tabs are free",
      "Replace it after any use",
    ],
    safetyTips: [
      "Never use water on a burning pan of oil or fat",
      "Turn off the heat if you can do so safely",
      "Pull the tabs, shield your hands with the blanket and lay it over the pan away from you",
      "Leave it in place until the pan has cooled completely",
      "If clothes are on fire: stop, drop and roll, or wrap the person in the blanket",
    ],
  },
  {
    id: "escape",
    name: "Escape equipment",
    description: "Tools that give you a second way out when the main exit is blocked, such as escape ladders for upper floors.",
    useCases: [
      "Upper-floor bedrooms without a second exit",
      "Homes where stairs could be cut off by fire",
    ],
    maintenanceTips: [
      "Store it close to the window it is meant for",
      "Check it for damage or wear",
      "Make sure everyone in the home knows where it is and how to use it",
    ],
    safetyTips: [
      "Plan two ways out of every room and practise your escape plan",
      "Choose a meeting point outside, a safe distance from the building",
      "Keep escape routes and windows clear of furniture",
      "Feel doors with the back of your hand before opening. If hot, use another way",
    ],
  },
  {
    id: "signage",
    name: "Exit signs and lighting",
    description: "Signs and emergency lights that show the way to exits, including during a power cut.",
    useCases: [
      "Marking exits and escape routes in public buildings",
      "Lighting stairwells and corridors when the power fails",
      "Showing where fire-fighting equipment is kept",
    ],
    maintenanceTips: [
      "Test emergency lighting as local rules require",
      "Keep signs clean, lit and unobstructed",
    ],
    safetyTips: [
      "In an unfamiliar building, note the nearest exit when you arrive",
      "Follow exit signs, which may be quicker than the way you came in",
      "Never use a lift during a fire. Use the stairs",
    ],
  },
];

const classes = [
  { k: "A", d: "Ordinary combustibles: wood, paper, cloth" },
  { k: "B", d: "Flammable liquids: petrol, solvents, oil-based paint" },
  { k: "C", d: "Energized electrical equipment" },
  { k: "D", d: "Combustible metals. Special extinguishers only" },
  { k: "K", d: "Cooking oils and fats" },
];

export default function FireSafetyEquipment() {
  const { t } = useTranslation();
  const cname = useCountryName();
  const tx = useTx();
  const here = useCountry();
  // prefer a fire number if the country lists one, else the main emergency number
  const fireNum = here.nums.find((n) => n.kind === "fire" || n.kind === "fireamb") ?? here.nums[0];
  const tel = `tel:${fireNum.number.replace(/[\s-]/g, "")}`;

  const steps = [
    { I: DoorOpen, k: t("v2.fireOut", "Get out"), d: t("v2.fireOutBody", "Shout to warn everyone and leave at once. Close doors behind you. If there is smoke, stay low.") },
    { I: Ban, k: t("v2.fireStay", "Stay out"), d: t("v2.fireStayBody", "Never go back inside for people, pets or belongings. Tell firefighters who may still be inside.") },
    { I: Phone, k: t("v2.fireCall", "Call"), d: t("v2.fireCallBody", "Call the fire service from a safe place outside. Give the address and what is burning.") },
  ];

  const pass = [
    { k: "P", w: t("v2.passPull", "Pull"), d: t("v2.passPullBody", "Pull the pin to break the seal.") },
    { k: "A", w: t("v2.passAim", "Aim"), d: t("v2.passAimBody", "Aim low, at the base of the fire, not the flames.") },
    { k: "S", w: t("v2.passSqueeze", "Squeeze"), d: t("v2.passSqueezeBody", "Squeeze the handle slowly and evenly.") },
    { k: "S", w: t("v2.passSweep", "Sweep"), d: t("v2.passSweepBody", "Sweep from side to side until the fire is out.") },
  ];

  return (
    <section className="container mx-auto px-5 pt-10 md:pt-16">
      <p className="eyebrow text-primary fade-in">{t("v2.fireEyebrow", "Fire safety")}</p>
      <h1 className="font-display font-extrabold uppercase text-[clamp(34px,8vw,120px)] leading-[0.9] [overflow-wrap:anywhere] [hyphens:auto] mt-3">
        <span className="line-mask"><span>{t("nav.fireSafety", "Fire Safety Equipment")}</span></span>
      </h1>

      {/* what to do first */}
      <div className="fade-in mt-10 rounded-[2rem] bg-primary text-primary-foreground p-6 md:p-10" style={{ "--d": "200ms" } as CSSProperties}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0">
            <p className="eyebrow opacity-85">{t("v2.fireFirst", "If there is a fire")}</p>
            <h2 className="font-display font-extrabold uppercase text-[clamp(32px,5vw,64px)] leading-[0.92] mt-3">
              {t("v2.fireHeadline", "Get out. Stay out. Call.")}
            </h2>
          </div>
          <a href={tel} className="press inline-flex items-center gap-4 rounded-full bg-white text-primary pl-3 pr-6 h-16 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary">
            <span className="grid place-items-center w-11 h-11 rounded-full bg-primary text-primary-foreground"><Phone className="w-5 h-5" /></span>
            <span>
              <span className="block font-display font-extrabold tnum text-3xl leading-none">{fireNum.number}</span>
              <span className="block text-xs opacity-80 mt-0.5">{t(`v2.kind.${fireNum.kind}`, kindLabel[fireNum.kind])}, {cname(here)}</span>
            </span>
          </a>
        </div>
        <ol className="grid gap-3 md:grid-cols-3 mt-8">
          {steps.map(({ I, k, d }, i) => (
            <li key={k} className="rounded-2xl bg-white/12 p-5">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center w-10 h-10 rounded-full bg-white/20"><I className="w-5 h-5" /></span>
                <span className="eyebrow opacity-85">0{i + 1}</span>
              </div>
              <p className="font-display font-bold text-2xl mt-4">{k}</p>
              <p className="mt-2 text-sm opacity-90">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm md:text-base font-medium max-w-3xl">
          {t("v2.fireOnlySmall", "Only try to put a fire out if it is small and contained, it is not spreading, you have a clear exit behind you, and everyone else is already leaving. If the fire is not small, or you are unsure, get out and call the fire service.")}
        </p>
      </div>

      {/* PASS */}
      <div className="mt-24">
        <p className="eyebrow text-primary">01</p>
        <h2 className="reveal font-display font-extrabold uppercase text-[clamp(36px,6vw,80px)] leading-[0.92] mt-3">
          {t("v2.passTitle", "Using an extinguisher")}
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          {t("v2.passLead", "Remember PASS. Stand with your back to an exit, a safe distance from the fire.")}
        </p>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mt-10">
          {pass.map((p, i) => (
            <li key={p.w} className="reveal rounded-2xl border border-border bg-card p-6">
              <span className="block font-display font-extrabold text-[clamp(64px,8vw,112px)] leading-none text-primary">{p.k}</span>
              <p className="font-display font-bold text-2xl mt-4">{p.w}</p>
              <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              <span className="sr-only">{t("v2.step", "Step")} {i + 1}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 flex items-start gap-3 rounded-2xl border border-primary/40 bg-primary/5 p-5 text-sm md:text-base">
          <AlertTriangle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          {t("v2.passWarn", "If the fire does not go out quickly, or the extinguisher runs out, stop. Get out, close the door behind you and call the fire service.")}
        </p>
      </div>

      {/* classes */}
      <div className="mt-24">
        <p className="eyebrow text-primary">02</p>
        <h2 className="reveal font-display font-extrabold uppercase text-[clamp(36px,6vw,80px)] leading-[0.92] mt-3">
          {t("v2.classesTitle", "Extinguisher classes")}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 mt-10">
          {classes.map((c) => (
            <li key={c.k} className="reveal rounded-2xl border border-border bg-card p-5">
              <span className="grid place-items-center w-14 h-14 rounded-2xl bg-muted font-display font-extrabold text-3xl">{c.k}</span>
              <p className="mt-4 text-sm">{tx(c.d)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex items-start gap-3 text-sm text-muted-foreground max-w-3xl">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          {t("v2.classesNote", "These are the letters used in the United States. Other regions use different letters for some classes, so always read the label on the extinguisher. Never use water on electrical or cooking-oil fires.")}
        </p>
      </div>

      {/* equipment */}
      <div className="mt-24">
        <p className="eyebrow text-primary">03</p>
        <h2 className="reveal font-display font-extrabold uppercase text-[clamp(36px,6vw,80px)] leading-[0.92] mt-3 mb-10">
          {t("v2.equipmentTitle", "Equipment guide")}
        </h2>
        <Tabs defaultValue="extinguisher" className="w-full">
          <TabsList className="flex flex-wrap h-auto justify-start gap-1 rounded-[22px] border border-border bg-card p-1">
            {equipmentItems.map((item) => (
              <TabsTrigger key={item.id} value={item.id}
                className="rounded-full h-10 px-4 text-muted-foreground hover:text-foreground data-[state=active]:bg-foreground data-[state=active]:text-background data-[state=active]:shadow-none">
                {tx(item.name)}
              </TabsTrigger>
            ))}
          </TabsList>

          {equipmentItems.map((item) => (
            <TabsContent key={item.id} value={item.id} className="mt-4 rounded-2xl">
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <span className="grid place-items-center w-12 h-12 rounded-2xl bg-muted shrink-0"><FireExtinguisher className="w-6 h-6" /></span>
                  <div>
                    <h3 className="font-display font-bold text-3xl leading-tight">{tx(item.name)}</h3>
                    <p className="mt-2 text-muted-foreground max-w-3xl">{tx(item.description)}</p>
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-3 mt-8">
                  {[
                    { I: Info, k: t("v2.uses", "Where it is used"), list: item.useCases },
                    { I: CheckCircle2, k: t("v2.upkeep", "Upkeep"), list: item.maintenanceTips },
                    { I: AlertTriangle, k: t("v2.safety", "Safety"), list: item.safetyTips, hot: true },
                  ].map(({ I, k, list, hot }) => (
                    <div key={k} className={`rounded-2xl p-5 ${hot ? "bg-primary/5 border border-primary/30" : "bg-muted"}`}>
                      <h4 className="flex items-center gap-2 font-semibold">
                        <I className={`w-4 h-4 ${hot ? "text-primary" : ""}`} />{k}
                      </h4>
                      <ul className="mt-3 grid gap-2 text-sm">
                        {list.map((x) => (
                          <li key={x} className="flex gap-2"><ArrowRight className="w-3.5 h-3.5 shrink-0 mt-1 text-muted-foreground" />{tx(x)}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <p className="text-sm text-muted-foreground mt-10 max-w-2xl">
        {t("v2.fireNote", "Fire codes differ by country and building. For advice on what your home or workplace needs, contact your local fire service.")}
      </p>
    </section>
  );
}
