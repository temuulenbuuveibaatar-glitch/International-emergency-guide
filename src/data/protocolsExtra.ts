// Six protocols added December 2026. Content follows ERC 2025 / IFRC first-aid guidance and NHS public advice.
// Same shape as the maps in pages/ProtocolDetail.tsx; {{num}} becomes the selected country's emergency number.
import type { LucideIcon } from "lucide-react";
import { BedSingle, Footprints, MountainSnow, CloudFog, PersonStanding, Droplets } from "lucide-react";

export type ExtraStep = { title: string; description: string; important: boolean; duration: string; tips: string[] };

export const extraProtocols = [
  { id: "recovery-position-2025", title: "Unresponsive but Breathing (Recovery Position)", description: "Keep the airway open for someone who is not responding but is breathing normally.", category: "critical", estimatedTime: "1-2 minutes" },
  { id: "fainting-2025", title: "Fainting", description: "What to do when someone feels faint or has fainted, and when fainting needs a doctor.", category: "neurological", estimatedTime: "5-10 minutes" },
  { id: "nosebleed-2025", title: "Nosebleed", description: "Lean forward, pinch the soft part of the nose, and know when to get help.", category: "trauma", estimatedTime: "10-20 minutes" },
  { id: "sprains-strains-2025", title: "Sprains and Strains", description: "Cold, rest, support and raising the limb, and the signs that it may be a fracture.", category: "orthopedic", estimatedTime: "20 minutes" },
  { id: "frostbite-2025", title: "Frostbite", description: "Safe rewarming in warm water, what never to do, and protecting the skin afterwards.", category: "environmental", estimatedTime: "30-60 minutes" },
  { id: "carbon-monoxide-2025", title: "Carbon Monoxide Poisoning", description: "Get everyone into fresh air, call for help, and why everyone exposed needs a check.", category: "toxicological", estimatedTime: "Until EMS arrives" },
];

export const extraMeta: Record<string, { icon: LucideIcon; urgent: boolean }> = {
  "recovery-position-2025": { icon: BedSingle, urgent: true },
  "fainting-2025": { icon: PersonStanding, urgent: false },
  "nosebleed-2025": { icon: Droplets, urgent: false },
  "sprains-strains-2025": { icon: Footprints, urgent: false },
  "frostbite-2025": { icon: MountainSnow, urgent: false },
  "carbon-monoxide-2025": { icon: CloudFog, urgent: true },
};

export const extraSteps: Record<string, ExtraStep[]> = {
  "recovery-position-2025": [
    { title: "Check Response and Breathing", description: "Tap the shoulders and ask loudly 'Are you all right?' If there is no response, tilt the head back and lift the chin. Look, listen and feel for normal breathing for up to 10 seconds. If they are not breathing normally, start CPR instead.", important: true, duration: "10 seconds", tips: ["Gasping is not normal breathing", "If in doubt, start CPR", "Do not search the mouth with your fingers"] },
    { title: "Call {{num}}", description: "If they are breathing normally but not responding, call {{num}} or ask someone else to. Put the phone on speaker so your hands stay free.", important: true, duration: "30 seconds", tips: ["Say they are unresponsive but breathing", "Stay with them", "Send someone for an AED if one is near"] },
    { title: "Roll Them onto Their Side", description: "Kneel beside them. Place the arm nearest you at a right angle to the body. Bring the far arm across the chest and hold the back of that hand against their near cheek. Bend the far knee up, then pull on that knee to roll them towards you onto their side.", important: true, duration: "30 seconds", tips: ["Keep their hand pressed against the cheek as they roll", "Move them gently", "A pregnant woman should lie on her left side"] },
    { title: "Open the Airway", description: "Adjust the top leg so the hip and knee are bent at right angles. Tilt the head back slightly and keep the mouth pointing down so vomit or blood can drain out.", important: true, duration: "15 seconds", tips: ["Mouth angled down", "Head tilted back", "Top leg stops them rolling forward"] },
    { title: "Keep Checking Breathing", description: "Watch their breathing all the time until help arrives. If it stops or becomes abnormal, roll them onto their back and start CPR. If they stay in this position for more than 30 minutes, turn them onto the other side.", important: true, duration: "Until EMS arrives", tips: ["Check breathing continuously", "Keep them warm", "Note any changes for the ambulance crew"] },
  ],
  "fainting-2025": [
    { title: "Spot the Warning Signs", description: "Light-headedness, pale and sweaty skin, nausea, blurred or narrowing vision. Help the person sit or lie down straight away so they do not fall.", important: true, duration: "Seconds", tips: ["Lying down early can stop the faint", "Crossing the legs and tensing the muscles can help", "Clenching the fists can help too"] },
    { title: "Lie Them Down and Raise the Legs", description: "If they have fainted, check they are breathing normally, then lay them on their back (a pregnant woman on her side). If there is no injury, raise their legs about 30 cm, for example on a chair or a bag.", important: true, duration: "1-2 minutes", tips: ["Most people come round within a minute", "Do not sit them up quickly", "Check for injuries from the fall"] },
    { title: "Give Them Air", description: "Loosen anything tight around the neck and waist. Keep crowds back and open a window if you are indoors.", important: false, duration: "1 minute", tips: ["Fresh air helps", "Talk calmly", "Do not splash water on the face"] },
    { title: "If They Do Not Come Round", description: "If they do not respond within one minute, call {{num}}. If they are not breathing normally, start CPR. If they are breathing normally, put them in the recovery position.", important: true, duration: "Immediately", tips: ["One minute is the limit", "Check breathing", "Be ready to start CPR"] },
    { title: "Recovery and When to Get Help", description: "Let them lie still for a few minutes, then sit up slowly. Give nothing to eat or drink until they are fully alert. Call {{num}} or get medical help the same day if they fainted during exercise or while lying down, had chest pain, a racing heart or breathlessness, were injured, are pregnant, or have a heart condition.", important: true, duration: "10-15 minutes", tips: ["Stand up slowly", "Stay with them", "A first faint in an older adult needs a doctor"] },
  ],
  "nosebleed-2025": [
    { title: "Sit Up and Lean Forward", description: "Sit the person down and lean them forward. Do not tilt the head back: blood runs down the throat and can cause vomiting. Ask them to breathe through the mouth and spit out any blood.", important: true, duration: "Immediately", tips: ["Forward, never back", "Spit, do not swallow", "Stay calm"] },
    { title: "Pinch the Soft Part of the Nose", description: "Pinch the soft part of the nose, just below the bony bridge, firmly and without letting go for 10 to 15 minutes. An ice pack wrapped in a cloth on the bridge of the nose can also help.", important: true, duration: "10-15 minutes", tips: ["Use a clock, do not peek", "Pinch below the bone", "Wrap ice, never on bare skin"] },
    { title: "Check and Repeat Once", description: "Release slowly. If it is still bleeding, pinch again for another 10 minutes.", important: false, duration: "10 minutes", tips: ["Release gently", "Do not pack tissue deep inside", "Keep leaning forward"] },
    { title: "Know When to Get Help", description: "Go to an emergency department if bleeding lasts longer than 20 minutes in total, the bleeding is heavy, it started after a blow to the head, or they take blood thinners. Call {{num}} if they feel faint, look pale or struggle to breathe.", important: true, duration: "As needed", tips: ["Blood thinners need a check", "Head injury needs a check", "Faintness is serious"] },
    { title: "Afterwards", description: "For the next 24 hours avoid blowing or picking the nose, heavy lifting, strenuous exercise, alcohol and hot drinks.", important: false, duration: "24 hours", tips: ["Rest", "No nose blowing", "Frequent nosebleeds need a doctor"] },
  ],
  "sprains-strains-2025": [
    { title: "Stop and Support", description: "Stop the activity and support the injured limb in the most comfortable position. If the limb looks misshapen, bone is visible, it is numb, or they cannot bear any weight, treat it as a possible fracture and get medical help.", important: true, duration: "Immediately", tips: ["Do not walk it off", "Support above and below the joint", "Deformity means fracture until proven otherwise"] },
    { title: "Cool It", description: "Hold a cold pack or ice wrapped in a cloth on the injury for up to 20 minutes. Repeat every 2 to 3 hours during the first day or two.", important: true, duration: "Up to 20 minutes", tips: ["Never put ice directly on skin", "Frozen peas in a towel work", "Stop if the skin goes numb or white"] },
    { title: "Rest and Raise", description: "Rest the injured part and raise it above the level of the heart when possible to reduce swelling.", important: false, duration: "First 48 hours", tips: ["Pillows under the leg", "Avoid putting weight on it", "Gentle movement after a day or two"] },
    { title: "Light Support", description: "A soft bandage can support the joint. It must not be tight: check that fingers or toes stay warm, pink and with normal feeling, and take it off at night.", important: false, duration: "As needed", tips: ["Snug, not tight", "Check circulation", "Take it off to sleep"] },
    { title: "Get It Checked", description: "Get same-day medical help if the pain is severe, they cannot put weight on it, they heard a crack, or the limb is numb, pale or blue. See a doctor if it is not getting better after a week.", important: true, duration: "As needed", tips: ["A crack at the time of injury matters", "Children's growth plates need a check", "Persistent pain needs an X-ray"] },
  ],
  "frostbite-2025": [
    { title: "Get Out of the Cold", description: "Move the person somewhere warm and sheltered. Check for hypothermia first, as it is more dangerous than frostbite. Remove wet clothing and any rings or watches near the affected area before it swells.", important: true, duration: "Immediately", tips: ["Hypothermia comes first", "Remove jewelry early", "Dry clothing and blankets"] },
    { title: "Do Not Rub, Do Not Refreeze", description: "Do not rub the area or use snow. Do not start rewarming if there is any chance the area will freeze again before you reach shelter: thawing then refreezing causes far worse damage.", important: true, duration: "Throughout", tips: ["No rubbing", "No snow", "Avoid walking on thawed feet"] },
    { title: "Rewarm in Warm Water", description: "Put the affected part in warm water at 37 to 39 °C, the temperature of a comfortable bath, for about 30 minutes, until the skin is soft and color returns. Never use direct heat such as a fire, heater or hot water bottle: numb skin burns easily.", important: true, duration: "About 30 minutes", tips: ["Test the water with your own elbow", "Rewarming hurts: that is expected", "Keep the water warm, not hot"] },
    { title: "Protect the Skin", description: "Dry gently and cover loosely with dry sterile dressings. Put gauze between affected fingers or toes. Do not break any blisters. Raise the limb to reduce swelling.", important: false, duration: "5 minutes", tips: ["Loose dressings", "Leave blisters intact", "Keep fingers and toes apart"] },
    { title: "Get Medical Care", description: "All frostbite beyond mild, quickly fading numbness needs medical care. Pain relief such as ibuprofen can help if the person can safely take it. Call {{num}} if they are confused, very drowsy or shivering has stopped.", important: true, duration: "As soon as possible", tips: ["Hard, white or blistered skin needs a doctor", "Warm drinks if fully alert", "Watch for hypothermia"] },
  ],
  "carbon-monoxide-2025": [
    { title: "Recognize It", description: "Headache, dizziness, nausea, tiredness, confusion or shortness of breath, especially if several people or pets are ill in the same place, symptoms ease away from home, or a carbon monoxide alarm is sounding.", important: true, duration: "Seconds", tips: ["You cannot see or smell it", "Often mistaken for flu", "Alarms save lives"] },
    { title: "Get Everyone Out", description: "Get everyone, including pets, into fresh air immediately. Do not stay to look for the source. If you can do it on the way out, open doors and windows and turn off the appliance.", important: true, duration: "Immediately", tips: ["Leave first, investigate never", "Do not go back inside", "Help others out"] },
    { title: "Call {{num}}", description: "Call {{num}} from outside. Say you suspect carbon monoxide poisoning and how many people are affected.", important: true, duration: "1 minute", tips: ["Call from outside", "Give the number of people affected", "Mention anyone pregnant or unconscious"] },
    { title: "Care While You Wait", description: "Keep the person at rest and warm in fresh air. If they are unresponsive but breathing, put them in the recovery position. If they are not breathing normally, start CPR.", important: true, duration: "Until EMS arrives", tips: ["Rest reduces oxygen demand", "Check breathing", "Be ready for CPR"] },
    { title: "Everyone Exposed Needs a Check", description: "Everyone exposed should get a medical check, even if they feel better: effects can be delayed and are more dangerous in pregnancy, children and people with heart disease. Do not go back inside until a qualified engineer has checked the appliances.", important: true, duration: "Same day", tips: ["Feeling better is not the same as safe", "Pregnant women need urgent assessment", "Fit and test CO alarms"] },
  ],
};

export const extraWarnings: Record<string, string[]> = {
  "recovery-position-2025": ["If they are not breathing normally, do CPR, not the recovery position", "Suspected neck or back injury: move them only if the airway is at risk or you must leave them", "Breathing can stop without warning: keep watching"],
  "fainting-2025": ["Fainting during exercise can signal a heart problem", "Do not give food or drink until fully alert", "Not responding after one minute is an emergency"],
  "nosebleed-2025": ["Never tilt the head back", "Bleeding after a head injury needs medical care", "People on blood thinners bleed for longer"],
  "sprains-strains-2025": ["A sprain and a fracture can look the same", "Ice directly on the skin causes cold burns", "A bandage that is too tight cuts off circulation"],
  "frostbite-2025": ["Never rub frostbitten skin", "Never rewarm if it may refreeze", "Direct heat burns numb skin"],
  "carbon-monoxide-2025": ["Do not re-enter the building", "Symptoms can return or appear later", "Pregnancy greatly increases the risk to the baby"],
};

export const extraTips: Record<string, string[]> = {
  "recovery-position-2025": ["Side, head back, mouth down", "Keep checking breathing", "Not breathing normally: CPR"],
  "fainting-2025": ["Lie down, legs up", "One minute to come round", "Know the warning signs"],
  "nosebleed-2025": ["Lean forward", "Pinch soft part 10-15 minutes", "Over 20 minutes: get help"],
  "sprains-strains-2025": ["Cold up to 20 minutes", "Rest and raise", "Cannot bear weight: get it checked"],
  "frostbite-2025": ["No rubbing", "Warm water 37-39 °C", "No refreezing"],
  "carbon-monoxide-2025": ["Out first", "Call from outside", "Everyone gets checked"],
};
