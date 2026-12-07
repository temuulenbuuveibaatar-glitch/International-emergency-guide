import type { CSSProperties } from "react";
import { useState } from "react";
import { Link, useParams } from "wouter";
import { useTranslation } from "react-i18next";
import { useCountryName } from "@/lib/tx";
import { ArrowLeft, ArrowUpRight, Check, Clock, Info, Phone, RotateCcw, TriangleAlert } from "lucide-react";
import { emergencyProtocols } from "../data/protocols";
import { useCountry, kindLabel, kindIcon, type Kind } from "../data/emergencyNumbers";
import { metaFor } from "@/lib/protocolMeta";
import { extraSteps, extraWarnings, extraTips } from "../data/protocolsExtra";

/*
  Step text placeholders, filled per country at render time:
    {{num}}    main emergency number of the selected country
    {{poison}} poison-control number (or the main number when the country has none), with its label
    {{crisis}} crisis line (or the main number), with its label

  Translation keys: protocolSteps.<idWithoutDashes>.<k>.title|description|duration|tip1..3
  where <k> defaults to "step<N>". Steps whose medical content was revised use a new key
  (e.g. "step2r") so locales that still hold the old wording fall back to the corrected English.
*/
type Step = { k?: string; title: string; description: string; important: boolean; duration: string; tips: string[] };

const protocolSteps: Record<string, Step[]> = {
  "cpr-2025": [
    {
      title: "Check Responsiveness",
      description: "Tap shoulders firmly and shout 'Are you okay?' Look for normal breathing for no more than 10 seconds. If unresponsive and not breathing normally, begin CPR.",
      important: true,
      duration: "10 seconds",
      tips: ["Don't waste time checking pulse", "Gasping is not normal breathing", "Act quickly - every minute counts"]
    },
    {
      title: "Call for Help",
      description: "Call {{num}} immediately or have someone else do it. Ask for an AED if one is nearby. If alone with a phone, put it on speaker and stay with the person. If you have no phone, go and call {{num}} first, then come back.",
      important: true,
      duration: "30 seconds",
      tips: ["Speaker phone allows continued CPR", "AED is crucial for survival", "Every second counts"]
    },
    {
      title: "Position Person",
      description: "Place on back on a firm, flat surface. Kneel beside the chest. Place the heel of one hand on the centre of the chest (lower half of the breastbone). Place the other hand on top, interlacing fingers.",
      important: true,
      duration: "15 seconds",
      tips: ["Firm surface is essential", "Center of chest, not too high", "Keep arms straight"]
    },
    {
      title: "Begin Chest Compressions",
      description: "Push hard and fast, 5-6 cm (about 2 inches) deep. Allow complete chest recoil between compressions. Compress at 100-120 per minute. Count out loud.",
      important: true,
      duration: "Continuous cycles",
      tips: ["Think 'Stayin' Alive' tempo", "Let chest come back up completely", "Don't lean on chest"]
    },
    {
      title: "Provide Rescue Breaths (if trained)",
      description: "After 30 compressions, tilt head back, lift chin, pinch nose. Cover mouth completely and give 2 breaths (1 second each). Watch for chest rise.",
      important: false,
      duration: "5 seconds",
      tips: ["Untrained: hands-only CPR is fine", "Don't over-ventilate", "Chest should rise with each breath"]
    },
    {
      title: "Continue Until Help Arrives",
      description: "Don't stop until EMS arrives, person starts breathing normally, or you become exhausted. Use AED immediately when available and follow voice prompts.",
      important: true,
      duration: "Until relieved by professionals",
      tips: ["Quality compressions save lives", "AED will guide you through process", "Don't give up"]
    }
  ],
  "choking-2025": [
    {
      title: "Assess the Situation",
      description: "Look for universal choking sign (hands clutching throat). Ask 'Are you choking?' If person can cough, speak, or breathe, encourage coughing. If they cannot breathe, cough, or speak, act immediately.",
      important: true,
      duration: "5-10 seconds",
      tips: ["Coughing means some air is moving", "Silent choking is more dangerous", "Act quickly but stay calm"]
    },
    {
      title: "Position for Back Blows",
      description: "Stand to side and slightly behind. Support chest with one hand, lean them forward so object falls out rather than down throat. Infants under 1 year only: hold face-down along your forearm, supporting the head.",
      important: true,
      duration: "5 seconds",
      tips: ["Forward position is crucial", "Support them securely", "Different technique for infants"]
    },
    {
      title: "Give 5 Sharp Back Blows",
      description: "Using heel of hand, give up to 5 sharp blows between shoulder blades. Each blow separate and distinct. Check after each blow whether the blockage has cleared.",
      important: true,
      duration: "15-20 seconds",
      tips: ["Each blow should be forceful", "Only remove visible objects", "Don't do blind finger sweeps"]
    },
    {
      title: "Perform 5 Abdominal Thrusts",
      description: "Stand behind person. Place fist above navel, below ribs. Grasp with other hand, give 5 quick upward/inward thrusts. For pregnant or very large persons, use chest thrusts.",
      important: true,
      duration: "15-20 seconds",
      tips: ["Above navel, below ribs", "Quick, upward motion", "Modify for pregnancy/obesity"]
    },
    {
      title: "Continue Alternating Techniques",
      description: "Keep alternating 5 back blows and 5 abdominal thrusts until object expelled, person can breathe/speak, or becomes unconscious. Stay with person throughout.",
      important: true,
      duration: "Until successful or unconscious",
      tips: ["Don't give up quickly", "Encourage coughing between cycles", "Be ready for sudden success"]
    },
    {
      title: "If Person Becomes Unconscious",
      description: "Lower to ground, call {{num}} if not done. Begin CPR with chest compressions. Before rescue breaths, check mouth and remove visible objects only. Continue CPR until help arrives.",
      important: true,
      duration: "Until EMS arrives",
      tips: ["CPR may dislodge object", "Check mouth before each breath cycle", "Don't stop compressions to search for object"]
    }
  ],
  "stroke-befast-2025": [
    {
      title: "Balance - Check for Loss of Coordination",
      description: "Ask about sudden balance loss, dizziness, or coordination problems. Look for trouble walking, loss of coordination, unexplained falls. Don't ask them to walk to test it.",
      important: true,
      duration: "30 seconds",
      tips: ["May be only sign of posterior stroke", "Ask about recent falls", "Sudden onset is key"]
    },
    {
      title: "Eyes - Check for Vision Loss",
      description: "Ask about sudden vision loss, double vision, or visual field cuts. Have them track your finger. Test peripheral vision by wiggling fingers.",
      important: true,
      duration: "30 seconds",
      tips: ["Vision changes can be subtle", "Check both eyes", "May complain of dark areas"]
    },
    {
      title: "Face - Check for Facial Drooping",
      description: "Ask person to smile broadly showing teeth. Look for uneven/lopsided smile, facial drooping, or asymmetric movement.",
      important: true,
      duration: "30 seconds",
      tips: ["Most recognizable stroke sign", "Check both sides of face", "May affect speech muscles too"]
    },
    {
      title: "Arms - Check for Weakness",
      description: "Ask them to hold both arms straight out in front for 10 seconds, palms up, eyes closed. Look for one arm drifting down, inability to lift one arm, or weakness.",
      important: true,
      duration: "30 seconds",
      tips: ["One-sided weakness is classic", "Compare both sides", "May be subtle initially"]
    },
    {
      title: "Speech - Check for Speech Problems",
      description: "Ask to repeat a simple phrase. Listen for slurred speech, wrong words, or inability to understand.",
      important: true,
      duration: "30 seconds",
      tips: ["Speech problems are very common", "Check understanding too", "May have trouble finding words"]
    },
    {
      title: "Time - Call {{num}} Immediately",
      description: "If ANY signs present, note exact time symptoms started (or when last seen well) and call {{num}}. Tell dispatcher 'possible stroke' and time of onset. Time is brain.",
      important: true,
      duration: "2-3 minutes",
      tips: ["Don't wait for more symptoms", "Time determines treatment options", "Transport to stroke center if available"]
    }
  ],
  "bleeding-control-2025": [
    {
      title: "Scene Safety and Protection",
      description: "Assess scene for ongoing dangers. Wear gloves or create barrier with plastic bags/cloth. Your safety first - you can't help if you become injured.",
      important: true,
      duration: "15-30 seconds",
      tips: ["Universal precautions with blood", "Use any barrier available", "Don't become second victim"]
    },
    {
      k: "step2r",
      title: "Call {{num}} for Severe Bleeding",
      description: "Call {{num}} now, or have someone else call while you act. Say 'severe bleeding' and give the exact location. Put the phone on speaker so your hands stay free.",
      important: true,
      duration: "30 seconds",
      tips: ["Don't delay for severe bleeding", "Send someone else to call if you can", "Keep pressing while you talk"]
    },
    {
      title: "Apply Direct Pressure",
      description: "Place clean cloth/gauze directly on wound. Press firmly with both hands if needed. Don't peek or lift to check - maintain constant pressure.",
      important: true,
      duration: "Continuous pressure",
      tips: ["Most effective bleeding control", "Don't remove blood-soaked materials", "Use whatever clean material available"]
    },
    {
      k: "step4r",
      title: "Pack Deep Wounds",
      description: "If a deep wound keeps bleeding and is somewhere a tourniquet can't go (neck, armpit, groin), pack it: push gauze or clean cloth firmly into the wound until it is full, then press down hard with both hands and keep pressing.",
      important: true,
      duration: "Until help takes over",
      tips: ["Fill the wound, then press", "Use hemostatic gauze if you have it", "Don't remove packing once it is in"]
    },
    {
      k: "step5r",
      title: "Tourniquet for Life-Threatening Limb Bleeding",
      description: "For life-threatening bleeding from an arm or leg, apply a tourniquet straight away - don't wait to see if pressure works. Place it 5-7 cm (2-3 inches) above the wound, never over a joint, and tighten until the bleeding stops. Note the time it was applied. If you have no tourniquet, keep firm direct pressure.",
      important: true,
      duration: "Until medical professionals remove",
      tips: ["Commercial tourniquets work best", "Tight enough to stop the bleeding, even if it hurts", "Write the time on the tourniquet or skin"]
    },
    {
      k: "step6r",
      title: "Keep Warm and Watch for Shock",
      description: "Keep the pressure on. Help them lie down, cover them to keep warm, and reassure them. Watch for shock: pale, cold, clammy skin, fast breathing, confusion or drowsiness. If they stop breathing normally, start CPR.",
      important: true,
      duration: "Until help arrives",
      tips: ["Lie them down", "Keep them warm", "Nothing to eat or drink"]
    }
  ],
  "heart-attack-2025": [
    {
      title: "Recognize Heart Attack Symptoms",
      description: "Classic: chest pain/pressure, shortness of breath, nausea, sweating, pain to arms/jaw/back. Women and people with diabetes may have atypical symptoms: fatigue, indigestion, back/jaw pain without chest pain.",
      important: true,
      duration: "Ongoing assessment",
      tips: ["Don't wait for classic symptoms", "Women often have different symptoms", "Trust your instincts"]
    },
    {
      title: "Call {{num}} - Don't Drive",
      description: "Call {{num}} immediately, don't drive to hospital. Say 'possible heart attack' with location. Ambulance crews can start treatment on the way.",
      important: true,
      duration: "2-3 minutes",
      tips: ["EMS has better outcomes", "Treatment starts immediately", "Direct to cardiac center"]
    },
    {
      k: "step3r",
      title: "Aspirin - Only If Safe",
      description: "If the person is an adult, fully alert and able to swallow, give 150-325 mg aspirin to chew - but only if they are not allergic to aspirin, do not take blood thinners, and there is no sign of a stroke. Don't delay the call to find aspirin.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Adults only", "Chew, don't swallow whole", "Not if a stroke is possible"]
    },
    {
      title: "Position for Comfort",
      description: "Help sit upright in chair or half-sitting with pillows - reduces heart workload. Loosen tight clothing. Keep calm and still. Don't let them walk around.",
      important: false,
      duration: "Throughout care",
      tips: ["Don't let them lie flat", "Reduce anxiety", "Keep them warm"]
    },
    {
      title: "Monitor and Reassure",
      description: "Stay with person until help arrives. Monitor breathing and consciousness. Be prepared to perform CPR if they become unresponsive and stop breathing normally.",
      important: true,
      duration: "Until EMS arrives",
      tips: ["Keep them calm", "Note time symptoms started", "Be ready for CPR"]
    }
  ],
  "respiratory-distress-2025": [
    {
      title: "Assess Breathing Emergency",
      description: "Check for severe shortness of breath, inability to speak in full sentences, blue lips/fingernails, gasping, or wheezing. Look for use of neck and shoulder muscles to breathe.",
      important: true,
      duration: "30 seconds",
      tips: ["Can't speak = severe emergency", "Blue color = oxygen emergency", "Sitting upright = breathing easier"]
    },
    {
      title: "Call {{num}} for Severe Distress",
      description: "Call {{num}} immediately if they can't speak in full sentences, their lips turn blue, or they are getting worse. Say 'breathing emergency' and describe what you see.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Don't delay for severe symptoms", "Describe exact breathing pattern", "Stay on the line"]
    },
    {
      title: "Position for Optimal Breathing",
      description: "Help sit upright in tripod position (leaning forward, hands on knees). Open windows for fresh air. Loosen tight clothing around neck and chest.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Upright position helps breathing", "Fresh air can help", "Remove restrictive clothing"]
    },
    {
      title: "Assist with Their Reliever Inhaler",
      description: "If the person has their own prescribed reliever inhaler, help them use it (with a spacer if they have one). Shake well, breathe out fully, seal lips around mouthpiece, press and breathe in slowly and deeply.",
      important: false,
      duration: "2-3 minutes",
      tips: ["Only use their prescribed inhaler", "Use a spacer if available", "Follow their asthma action plan for repeat doses"]
    },
    {
      title: "Monitor and Reassure",
      description: "Stay calm and keep person calm. Monitor breathing continuously. Be prepared for CPR if they become unresponsive and stop breathing normally.",
      important: true,
      duration: "Until EMS arrives",
      tips: ["Anxiety worsens breathing", "Normal adult rate: 12-20 breaths/min", "Be ready for CPR"]
    }
  ],
  "burns-2025": [
    {
      title: "Ensure Scene Safety",
      description: "Stop the burning: remove from the heat source if safe. Switch off electricity for electrical burns. Check for ongoing fire, chemical, or electrical hazards. Don't become another victim.",
      important: true,
      duration: "30 seconds",
      tips: ["Your safety first", "Stop the burning process", "Check for electrical hazards"]
    },
    {
      title: "Assess Burn Severity",
      description: "Superficial: red and painful. Partial thickness: blisters, very painful. Full thickness: white, leathery or charred, may not hurt. Call {{num}} for large or deep burns, burns to the face, hands, feet, genitals or airway, electrical or chemical burns, and burns in young children or older adults.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Person's palm with fingers is about 1% of the body", "Location matters as much as size", "Deep burns may not hurt"]
    },
    {
      title: "Cool the Burn",
      description: "Cool with cool running water for at least 20 minutes - not ice or iced water. Remove jewellery and loose clothing near the burn before swelling starts, unless stuck to the skin. For chemical burns, brush off any powder, then flush with plenty of water.",
      important: true,
      duration: "At least 20 minutes",
      tips: ["Cool running water, not ice", "Remove jewellery early", "Keep the rest of the person warm"]
    },
    {
      title: "Cover Loosely",
      description: "After cooling, cover loosely with cling film (plastic wrap) laid on in strips, or a clean non-fluffy dressing. Don't wrap tightly. Don't break blisters. Never put ice, butter, oils, creams or toothpaste on a burn.",
      important: true,
      duration: "5 minutes",
      tips: ["Cling film laid on, not wrapped", "Don't break blisters", "No creams or home remedies"]
    },
    {
      title: "Keep Warm and Get Help",
      description: "Keep the person warm - cool the burn, not the person. Watch for shock: pale, clammy skin, fast breathing. Get medical care for any burn larger than the person's palm, any deep burn, and burns to the face, hands, feet, joints or genitals.",
      important: false,
      duration: "Ongoing",
      tips: ["Cool the burn, warm the person", "Burns can cause shock", "Children get cold quickly"]
    }
  ],
  "fractures-2025": [
    {
      title: "Assess for Fracture",
      description: "Look for deformity, swelling, inability to bear weight, severe pain, numbness/tingling. Compare to uninjured side. Check colour, warmth, feeling and movement below the injury.",
      important: true,
      duration: "2-3 minutes",
      tips: ["Compare both sides", "Check below the injury", "Note what you find"]
    },
    {
      title: "Control Any Bleeding",
      description: "If open fracture (bone showing), control bleeding with pressure around the bone, not on it. Don't push bone back in. Cover with a clean dressing.",
      important: true,
      duration: "Variable",
      tips: ["Don't push bone in", "Pressure around, not on bone", "Open fracture needs hospital care"]
    },
    {
      title: "Support the Injury",
      description: "Support the injured part in the position you found it. If you must move the person or help is far away, splint it including the joints above and below, using padded rigid material. It should fit snugly without cutting off circulation.",
      important: true,
      duration: "10-15 minutes",
      tips: ["Support in position found", "Pad the splint", "Check circulation after splinting"]
    },
    {
      title: "Check Circulation Frequently",
      description: "Check skin colour, warmth and feeling below the injury regularly. If it becomes pale, cold, numb or more painful, loosen the splint slightly.",
      important: true,
      duration: "Every 15 minutes",
      tips: ["Skin should be warm and pink", "Watch for numbness", "Loosen if circulation poor"]
    },
    {
      title: "Prepare for Transport",
      description: "Keep person still and comfortable. Apply a cold pack wrapped in cloth for up to 20 minutes at a time. Don't give food or drink in case surgery is needed.",
      important: false,
      duration: "Until medical care",
      tips: ["Never put ice directly on skin", "Keep them still", "Note time of injury"]
    }
  ],
  "seizure-2025": [
    {
      title: "Protect from Injury",
      description: "Clear area of hard objects. Place something soft under head. Don't restrain or hold down. Turn on side if possible to keep airway clear. Time the seizure.",
      important: true,
      duration: "Duration of seizure",
      tips: ["Don't restrain the person", "Clear dangerous objects", "Time is important information"]
    },
    {
      title: "Do NOT Put Anything in Mouth",
      description: "Never put fingers, spoons, or objects in mouth. Person cannot swallow tongue. May bite down hard and cause injury. Keep airway clear by positioning only.",
      important: true,
      duration: "Throughout seizure",
      tips: ["Cannot swallow tongue", "May bite objects/fingers", "Positioning keeps airway open"]
    },
    {
      title: "Call {{num}} If Needed",
      description: "Call {{num}} for a seizure lasting more than 5 minutes, repeated seizures, injury, pregnancy, diabetes, a first-ever seizure, a seizure in water, or slow recovery. Note what you saw.",
      important: true,
      duration: "During or after seizure",
      tips: ["More than 5 minutes = emergency", "First seizure needs evaluation", "Note what you observed"]
    },
    {
      title: "Post-Seizure Care",
      description: "Keep on side in recovery position. Check for injuries. Stay with person as they recover. They may be confused, tired, or embarrassed. Provide reassurance and privacy.",
      important: true,
      duration: "15-30 minutes",
      tips: ["Recovery position protects the airway", "Confusion is normal", "Provide privacy and reassurance"]
    },
    {
      title: "Monitor for Additional Seizures",
      description: "Watch for signs of another seizure. If seizures follow one another without full recovery in between, call {{num}} immediately - this is a medical emergency.",
      important: true,
      duration: "Until fully recovered",
      tips: ["Repeated seizures = emergency", "Stay with them", "No full recovery between seizures = emergency"]
    }
  ],
  "anaphylaxis-2025": [
    {
      title: "Recognize Anaphylaxis Signs",
      description: "Look for: hives/swelling, difficulty breathing, throat tightness, rapid pulse, dizziness, nausea. Symptoms usually develop within minutes of exposure, but can take up to a few hours.",
      important: true,
      duration: "Immediate recognition",
      tips: ["Can progress rapidly", "May start with mild symptoms", "Known allergies increase risk"]
    },
    {
      title: "Call {{num}} Immediately",
      description: "Call {{num}} stating 'severe allergic reaction/anaphylaxis'. This is a life-threatening emergency requiring immediate treatment.",
      important: true,
      duration: "30 seconds",
      tips: ["Time is critical", "Don't wait to see if symptoms improve", "Mention any known allergies"]
    },
    {
      k: "step3r",
      title: "Use Adrenaline (Epinephrine) Auto-Injector",
      description: "Use the person's adrenaline (epinephrine) auto-injector straight away, into the outer thigh - through clothing if needed. Press firmly until it clicks and hold it in place as the device instructs (usually 3-10 seconds). Doses: 0.15 mg for children 15-30 kg; 0.3 mg for 30 kg and over (some adult devices are 0.5 mg). If there is no improvement after 5 minutes and a second injector is available, give a second dose.",
      important: true,
      duration: "30 seconds",
      tips: ["Don't delay adrenaline", "Can inject through clothing", "Second dose after 5 minutes if no better"]
    },
    {
      title: "Position Appropriately",
      description: "If breathing is difficult: let them sit up. If faint or dizzy: lie them flat with legs raised. If vomiting or pregnant: lie on side. Never let them stand up or walk, even if they feel better.",
      important: true,
      duration: "Throughout care",
      tips: ["Position based on symptoms", "Don't let them stand or walk", "Keep them warm"]
    },
    {
      title: "Monitor for Biphasic Reaction",
      description: "Symptoms can return hours after initial reaction. Stay with person and monitor. If they stop breathing normally, start CPR. Everyone who has had anaphylaxis needs hospital assessment.",
      important: true,
      duration: "Ongoing monitoring",
      tips: ["Reactions can return", "Hospital observation recommended", "Keep epinephrine nearby"]
    }
  ],
  "hypothermia-2025": [
    {
      title: "Recognize Hypothermia",
      description: "Look for shivering, confusion, slurred speech, drowsiness, loss of coordination. Severe: shivering stops, muscle stiffness, very slow breathing. Check responsiveness gently.",
      important: true,
      duration: "2-3 minutes",
      tips: ["Shivering may stop in severe cases", "Handle gently", "Confusion is early sign"]
    },
    {
      title: "Move to Warm Environment",
      description: "Get out of cold, wind, wet conditions. Move gently - rough handling can trigger dangerous heart rhythms. Remove wet clothing carefully. Handle like fragile glass.",
      important: true,
      duration: "5-10 minutes",
      tips: ["Gentle movements only", "Remove wet clothing", "Protect from wind"]
    },
    {
      title: "Begin Gradual Rewarming",
      description: "Wrap in dry blankets, warm clothes. Apply warm (not hot) packs to trunk, not extremities. Share body heat if available. Insulate from ground.",
      important: true,
      duration: "Ongoing",
      tips: ["Gradual warming only", "Warm the core first", "Avoid hot packs on arms/legs"]
    },
    {
      title: "Give Warm Beverages if Conscious",
      description: "If fully conscious and able to swallow, give warm, sweet drinks. No alcohol or caffeine. Small sips only. Stop if any swallowing problems.",
      important: false,
      duration: "Ongoing if conscious",
      tips: ["Only if fully conscious", "No alcohol/caffeine", "Small sips prevent choking"]
    },
    {
      title: "Monitor and Get Help",
      description: "Call {{num}}. Watch breathing closely - if they stop breathing normally, start CPR. Keep warming while you wait or during transport. Handle very gently throughout.",
      important: true,
      duration: "Until hospital care",
      tips: ["Be ready for CPR", "Continue warming during transport", "Gentle handling critical"]
    }
  ],
  "diabetic-emergency-2025": [
    {
      title: "Assess Blood Sugar Emergency",
      description: "Low sugar: confusion, sweating, shakiness, rapid pulse, hunger. High sugar: frequent urination, excessive thirst, fruity breath, nausea, confusion. Check for medical alert bracelet.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Low = rapid onset", "High = gradual onset", "Check medical alert jewelry"]
    },
    {
      title: "For Low Blood Sugar (Conscious)",
      description: "If they are awake and able to swallow, give 15-20g fast-acting sugar: 3-4 glucose tablets, half a cup (4oz) of fruit juice, or 1 tablespoon of honey. Wait 15 minutes; if still unwell, repeat, and call {{num}} if they don't improve. Then give a snack or meal.",
      important: true,
      duration: "15-30 minutes",
      tips: ["15g rule", "Fast-acting sugar", "Follow with a snack"]
    },
    {
      title: "For High Blood Sugar",
      description: "Call {{num}} if vomiting, very dehydrated, fruity breath, confused, or unconscious. Give small sips of water if fully alert. Don't give insulin unless it is their own and they can manage it.",
      important: true,
      duration: "Variable",
      tips: ["Fruity breath = possible ketoacidosis", "Small amounts of water only", "Don't give insulin"]
    },
    {
      title: "If Unconscious",
      description: "Call {{num}} immediately. Don't give anything by mouth. Place in recovery position. Be prepared for CPR. If you are trained and the person has prescribed glucagon, give it.",
      important: true,
      duration: "Until EMS arrives",
      tips: ["Nothing by mouth", "Recovery position", "Glucagon only if trained"]
    },
    {
      title: "Monitor and Note Details",
      description: "Watch for changes in consciousness. Note time of onset, what they ate, medication times. Stay with person until medical help arrives or fully recovered.",
      important: true,
      duration: "Until recovered",
      tips: ["Note the timeline", "Note recent meals/meds", "Watch for changes"]
    }
  ],
  "trauma-assessment-2025": [
    {
      title: "Ensure Scene Safety",
      description: "Check for ongoing dangers: traffic, fire, structural damage, violence. Wear gloves if available. Call {{num}} early. Don't become another victim.",
      important: true,
      duration: "30 seconds",
      tips: ["Scene safety first", "Look for multiple hazards", "Call for help early"]
    },
    {
      title: "Airway",
      description: "Check if they respond and are breathing. If unresponsive, open the airway with head-tilt/chin-lift (use a jaw thrust instead only if you are trained). An open airway comes before neck protection. Remove only objects you can see.",
      important: true,
      duration: "30-60 seconds",
      tips: ["Airway before neck", "Jaw thrust only if trained", "Clear visible objects only"]
    },
    {
      title: "Breathing",
      description: "Look for chest movement and listen for breathing. Note difficulty breathing or chest wounds. Leave an open chest wound uncovered or cover it loosely - don't seal it airtight. If not breathing normally, start CPR.",
      important: true,
      duration: "30-60 seconds",
      tips: ["Not breathing normally = CPR", "Don't seal chest wounds airtight", "Watch for worsening breathing"]
    },
    {
      title: "Circulation",
      description: "Look for and stop severe bleeding: firm direct pressure, or a tourniquet for life-threatening limb bleeding. Then look for shock: pale, cold, clammy skin, fast breathing, confusion.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Stop the bleeding first", "Tourniquet for limb bleeding", "Watch for shock signs"]
    },
    {
      title: "Disability (Alertness)",
      description: "Check how alert they are: Alert, responds to Voice, responds only to Pain, or Unresponsive (AVPU). Ask them to move fingers and toes and whether they can feel your touch.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Note changes over time", "Tell the ambulance crew", "Numbness or weakness = possible spinal injury"]
    },
    {
      title: "Exposure and Warmth",
      description: "Look for other injuries, moving them as little as possible. Then cover them with a blanket - injured people lose heat quickly.",
      important: true,
      duration: "2-3 minutes",
      tips: ["Check for hidden bleeding", "Prevent heat loss", "Move as little as possible"]
    }
  ],
  "spinal-injury-2025": [
    {
      title: "Suspect Spinal Injury",
      description: "High-risk causes: falls from height, road crashes, diving, high-impact sports. Signs: neck or back pain, numbness, tingling or weakness in arms or legs. Call {{num}}.",
      important: true,
      duration: "Immediate assessment",
      tips: ["How it happened matters", "Any numbness or weakness", "Older adults are at higher risk"]
    },
    {
      title: "Keep Head and Neck Still",
      description: "Ask them to keep still and reassure them. If needed, kneel behind and hold the head with your hands on both sides, in the position you found it. Don't use a cervical collar. If they are unresponsive and the airway is at risk, open it with head-tilt/chin-lift (jaw thrust only if trained) - the airway comes first.",
      important: true,
      duration: "Throughout care",
      tips: ["Hands, not a collar", "Don't force the head straight", "Airway before neck"]
    },
    {
      title: "Only Move If You Must",
      description: "Don't move them unless they are in danger, or need turning because they are vomiting or can't keep their airway clear. If you must turn them, get help and roll them as one unit, keeping head, neck and body in line.",
      important: true,
      duration: "2-3 minutes",
      tips: ["Get several helpers", "One person guides the head", "Move as one unit"]
    },
    {
      title: "Check Feeling and Movement",
      description: "Ask if they can feel your touch on hands and feet, and wiggle fingers and toes. Note any numbness or weakness and tell the ambulance crew. Recheck for changes.",
      important: true,
      duration: "2-3 minutes",
      tips: ["Compare both sides", "Note what you find", "Recheck for changes"]
    },
    {
      title: "Keep Warm and Watch",
      description: "Keep them warm and still while you wait. Watch breathing continuously. If they stop breathing normally, start CPR.",
      important: true,
      duration: "Until EMS arrives",
      tips: ["Cover with a blanket", "Watch breathing closely", "Note any changes"]
    }
  ],
  "head-injury-2025": [
    {
      title: "Check How Alert They Are",
      description: "Check whether they are Alert, respond to your Voice, respond only to Pain, or are Unresponsive (AVPU). Ask simple questions: name, where they are, what happened. Note whether the pupils look unequal.",
      important: true,
      duration: "2-3 minutes",
      tips: ["Note how alert they are", "Repeat checks over time", "Unequal pupils = emergency"]
    },
    {
      title: "Look for Danger Signs",
      description: "Call {{num}} if they were knocked out (even briefly), or have repeated vomiting, a seizure, confusion or drowsiness, a worsening headache, unequal pupils, weakness or numbness, or clear fluid from the nose or ears.",
      important: true,
      duration: "Ongoing assessment",
      tips: ["Knocked out = call", "Repeated vomiting is a warning", "Unequal pupils = emergency"]
    },
    {
      title: "Protect the Neck",
      description: "A head injury may also hurt the neck. If so, keep the head still with your hands; don't use a collar. If they are unresponsive and the airway is at risk, the airway comes first.",
      important: true,
      duration: "Throughout care",
      tips: ["Assume neck injury if knocked out", "Hands, not a collar", "Airway first"]
    },
    {
      title: "Control Bleeding",
      description: "Apply pressure around the wound edges, not directly on the skull if a fracture is suspected. Don't remove objects from the head. Cover open wounds with a clean dressing.",
      important: true,
      duration: "Until bleeding controlled",
      tips: ["Pressure around edges", "Don't remove objects", "Cover open wounds"]
    },
    {
      title: "Monitor and Position",
      description: "If awake and no neck injury is suspected, let them rest with head and shoulders slightly raised. If unresponsive but breathing, keep them still and support the head; roll them onto their side as one unit only if they vomit or the airway is at risk. Watch for vomiting and changes in alertness.",
      important: true,
      duration: "Until EMS arrives",
      tips: ["Head slightly raised if safe", "Monitor alertness", "Watch for vomiting"]
    }
  ],
  "heat-illness-2025": [
    {
      title: "Recognize Heat Emergency",
      description: "Heat exhaustion: heavy sweating, weakness, headache, nausea, dizziness. Heatstroke: very hot body with confusion, strange behaviour, collapse or seizure. People with exertional heatstroke (after exercise or work) may still be sweating.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Confusion is the key warning sign", "Sweating does not rule out heatstroke", "Heatstroke = emergency"]
    },
    {
      title: "Move to Cool Environment",
      description: "Stop all activity. Move to shade or an air-conditioned space. Remove excess clothing and loosen the rest.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Stop activity", "Cool environment first", "Remove excess clothing"]
    },
    {
      title: "Cool Fast - Cold Water Immersion",
      description: "For heatstroke, immerse the body in cold water up to the neck (bath, tub, tarp) straight away, keeping the head supported above water. If immersion isn't possible, soak them continuously with cold water while fanning, and place ice packs or cold wet towels over as much of the body as possible. For heat exhaustion: rest lying down in the cool and give sips of cool water or an oral rehydration drink if alert.",
      important: true,
      duration: "Ongoing",
      tips: ["Cold water up to the neck is fastest", "Otherwise: water, fanning and ice packs", "Drinks only if fully alert"]
    },
    {
      title: "Call {{num}} for Any Confusion",
      description: "Call {{num}} for any confusion, strange behaviour, collapse or seizure in the heat - even if they are still sweating. Keep cooling while you wait; don't stop cooling to move them.",
      important: true,
      duration: "If heatstroke signs",
      tips: ["Confusion = call", "Continue cooling", "Monitor closely"]
    },
    {
      title: "Monitor for Complications",
      description: "Watch for seizures, vomiting, loss of consciousness. If unresponsive but breathing, use the recovery position; if not breathing normally, start CPR. Without a thermometer, stop cold-water immersion after 15 minutes or once confusion clears, whichever comes first.",
      important: true,
      duration: "Until recovery",
      tips: ["Watch for seizures", "Be ready for CPR", "Stay with them"]
    }
  ],
  "drowning-2025": [
    {
      title: "Water Rescue Safety",
      description: "Reach, throw, don't go: use a stick, rope or anything that floats. Don't enter the water unless trained. Call {{num}} immediately or have someone call.",
      important: true,
      duration: "Seconds count",
      tips: ["Don't become a victim", "Reach or throw first", "Call for help early"]
    },
    {
      title: "Check Responsiveness and Breathing",
      description: "Once out of the water and on firm ground, check whether they respond and are breathing normally. Look for no more than 10 seconds. Don't check for a pulse.",
      important: true,
      duration: "10 seconds",
      tips: ["Gasping is not normal breathing", "No pulse check", "Act fast"]
    },
    {
      title: "Give 5 Rescue Breaths",
      description: "If not breathing normally, open the airway (head-tilt/chin-lift) and give 5 initial rescue breaths. Don't try to drain water from the lungs.",
      important: true,
      duration: "15 seconds",
      tips: ["5 breaths first", "Don't drain water", "Watch the chest rise"]
    },
    {
      title: "Then CPR 30:2",
      description: "Start CPR: 30 chest compressions then 2 rescue breaths, and repeat. Attach an AED as soon as one arrives (dry the chest first). Continue until help takes over or they breathe normally. If you can't give breaths, do hands-only CPR.",
      important: true,
      duration: "Until EMS arrives",
      tips: ["30 compressions, 2 breaths", "AED as soon as available", "Hands-only is better than nothing"]
    },
    {
      title: "Keep Warm",
      description: "Remove wet clothing and wrap in dry blankets. If breathing normally but unresponsive, place in the recovery position and keep checking breathing. Handle gently.",
      important: true,
      duration: "Throughout care",
      tips: ["Remove wet clothes", "Handle gently", "Keep warm"]
    }
  ],
  "overdose-naloxone-2025": [
    {
      title: "Recognize Opioid Overdose",
      description: "Signs: unconscious/unresponsive, slow or no breathing, blue lips/fingernails, gurgling or snoring sounds, limp body, pale/clammy skin. May have pinpoint pupils.",
      important: true,
      duration: "30 seconds",
      tips: ["Breathing is key sign", "Blue color = emergency", "Check responsiveness"]
    },
    {
      title: "Call {{num}} Immediately",
      description: "Call {{num}}. Say whether the person is unresponsive and whether they are breathing normally. In many places, laws protect people who call for help during an overdose.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Call first", "Put the phone on speaker", "Stay with the person"]
    },
    {
      title: "Not Breathing Normally? Start CPR",
      description: "If they are unresponsive and not breathing normally, start CPR straight away: 30 compressions and 2 rescue breaths if you are trained, otherwise hands-only compressions.",
      important: true,
      duration: "Until breathing returns",
      tips: ["Don't wait for naloxone to start CPR", "Gasping is not normal breathing", "Push hard and fast"]
    },
    {
      title: "Give Naloxone if Available",
      description: "Give naloxone as soon as you have it. Nasal spray: insert in a nostril and press firmly. Injection: follow the package directions. If there is no response after 2-3 minutes, give another dose. Keep CPR going while someone else gives it.",
      important: true,
      duration: "30 seconds",
      tips: ["Follow package directions", "Can repeat dose", "Works temporarily"]
    },
    {
      title: "Monitor and Prevent Re-overdose",
      description: "Naloxone can wear off before the opioid does, so the overdose can return. If they are breathing but drowsy, place them in the recovery position. Stay with them until help arrives and be ready to give more naloxone.",
      important: true,
      duration: "Until EMS arrives",
      tips: ["Naloxone is temporary", "Overdose can return", "Stay with person"]
    }
  ],
  "poisoning-2025": [
    {
      title: "Identify the Poison",
      description: "Try to identify substance: medication bottles, chemical containers, plants. Note amount taken and time. Look for burns around mouth, unusual odors, or altered mental state.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Keep poison container", "Note time and amount", "Look for burns"]
    },
    {
      title: "Call for Poison Advice",
      description: "Call {{poison}} with the container in hand and follow their instructions exactly. If the person is unconscious, having a seizure or has trouble breathing, call {{num}} immediately.",
      important: true,
      duration: "5-10 minutes",
      tips: ["Have container ready", "Follow exact instructions", "Stay on line"]
    },
    {
      title: "Don't Induce Vomiting",
      description: "Never make the person vomit unless told to by a poison centre or medical professional. Some substances cause more damage coming up. Don't give activated charcoal unless directed.",
      important: true,
      duration: "Throughout care",
      tips: ["No vomiting unless told", "Some poisons worse coming up", "Wait for instructions"]
    },
    {
      title: "Skin/Eye Contact",
      description: "For skin contact: remove contaminated clothing, flush with water for 20 minutes. For eye contact: flush with clean water for 20 minutes, holding eyelids open.",
      important: true,
      duration: "20 minutes flushing",
      tips: ["20 minutes minimum", "Remove contaminated clothes", "Hold eyelids open"]
    },
    {
      title: "Monitor and Transport",
      description: "Watch for breathing problems, seizures, loss of consciousness - if they stop breathing normally, start CPR. Bring the container to hospital. Note the time of exposure and symptoms.",
      important: true,
      duration: "Until medical care",
      tips: ["Bring container", "Note the timeline", "Be ready for CPR"]
    }
  ],
  "shock-2025": [
    {
      title: "Recognize Shock",
      description: "Signs: rapid weak pulse, pale/cool/clammy skin, fast breathing, confusion, anxiety, thirst. Causes: bleeding, heart problems, severe infections, allergic reactions.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Rapid weak pulse key", "Pale, cool, clammy", "Multiple causes"]
    },
    {
      title: "Call {{num}} Immediately",
      description: "Shock is life-threatening. Call {{num}} immediately. Say the person may be in shock and describe the cause if known.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Life-threatening emergency", "Describe cause", "Stay on the line"]
    },
    {
      title: "Control Bleeding",
      description: "If bleeding is present, control it immediately with firm direct pressure, or a tourniquet for life-threatening limb bleeding. This is the priority when blood loss is the cause.",
      important: true,
      duration: "Until controlled",
      tips: ["Stop bleeding first", "Firm direct pressure", "Tourniquet for limbs"]
    },
    {
      title: "Position Appropriately",
      description: "Help them lie down flat. If there is no sign of injury and it does not cause pain, you may raise their legs. If unresponsive but breathing: recovery position. If breathing is difficult: let them sit half-upright.",
      important: true,
      duration: "Throughout care",
      tips: ["Lie them down", "Position depends on injury", "Half-sitting if breathing is hard"]
    },
    {
      title: "Maintain Body Temperature",
      description: "Cover to prevent heat loss but don't overheat. Give nothing by mouth. Monitor breathing closely and be ready for CPR. Reassure and keep calm.",
      important: true,
      duration: "Until EMS arrives",
      tips: ["Prevent heat loss", "Nothing by mouth", "Monitor closely"]
    }
  ]
};

const protocolWarnings: Record<string, string[]> = {
  "cpr-2025": [
    "If untrained, provide hands-only CPR without rescue breaths",
    "Don't be afraid to push hard - you cannot make it worse",
    "Don't stop CPR to fetch an AED yourself - send someone else",
    "Don't stop compressions to check for pulse"
  ],
  "choking-2025": [
    "Never perform abdominal thrusts on infants under 1 year",
    "Don't use finger sweeps unless you can see the object",
    "Seek medical attention after abdominal thrusts, even if successful",
    "For infants: use back blows and chest thrusts only"
  ],
  "stroke-befast-2025": [
    "Don't give aspirin unless directed by emergency services",
    "Don't give food or water - swallowing may be impaired",
    "Time is critical - every minute counts for treatment options",
    "Don't wait for symptoms to worsen or pass"
  ],
  "bleeding-control-2025": [
    "Don't remove objects impaled in the body - pad around them and press around them",
    "Use gloves or another barrier if you can",
    "Don't raise the limb or use pressure points - firm direct pressure and a tourniquet are what work",
    "Don't remove blood-soaked dressings - add more on top and press harder",
    "Never loosen a tourniquet once applied - leave that to medical staff"
  ],
  "heart-attack-2025": [
    "No aspirin for children, or if allergic, on blood thinners, or if a stroke is possible",
    "Don't delay calling {{num}} to give medications",
    "Don't drive to hospital - wait for the ambulance",
    "Only help with nitroglycerin if it is the person's own prescription"
  ],
  "respiratory-distress-2025": [
    "Don't give inhaler medications unless prescribed to the patient",
    "Call {{num}} immediately for blue lips, severe distress, or inability to speak",
    "Don't leave person alone during breathing emergency",
    "Avoid anything that might further restrict breathing"
  ],
  "burns-2025": [
    "Never use ice or iced water on burns - only cool running water",
    "Don't break blisters or remove clothing stuck to burns",
    "Don't apply butter, oil, creams, toothpaste or home remedies",
    "Lay cling film on in strips - never wrap it tightly around a limb"
  ],
  "fractures-2025": [
    "Don't try to push protruding bones back into place",
    "Don't move person unless in immediate danger",
    "Check circulation frequently - loosen splint if compromised",
    "Don't give food or water in case surgery is needed"
  ],
  "seizure-2025": [
    "Never put anything in the person's mouth during seizure",
    "Don't restrain or hold down the person",
    "Call {{num}} for seizures lasting more than 5 minutes",
    "Don't give food, drink or tablets until fully alert - give rescue medicine only if it is in their care plan"
  ],
  "anaphylaxis-2025": [
    "Use adrenaline (epinephrine) immediately - don't wait for symptoms to worsen",
    "Call {{num}} even if adrenaline seems to help",
    "Never let them stand up or walk, even if they feel better",
    "Don't give oral medications to someone having trouble swallowing"
  ],
  "hypothermia-2025": [
    "Handle person very gently - rough movements can cause cardiac arrest",
    "Don't rewarm extremities first - warm the core",
    "Don't give alcohol or caffeine",
    "Don't use hot heat sources, and wrap warm packs - never put them directly on the skin"
  ],
  "diabetic-emergency-2025": [
    "Never give insulin yourself - they may take their own only if alert and able to manage it",
    "Don't give anything by mouth if person is unconscious",
    "If unsure whether sugar is high or low and they are conscious, treat as low",
    "Call {{num}} for an unconscious diabetic emergency"
  ],
  "trauma-assessment-2025": [
    "Don't move person unless in immediate danger",
    "Keep the head still if a spinal injury is possible - but an open airway comes first",
    "Stop life-threatening bleeding at once, then work through airway, breathing, circulation",
    "Control severe bleeding before moving on"
  ],
  "spinal-injury-2025": [
    "Don't move someone with a suspected spinal injury unless they are in danger or their airway is at risk",
    "No cervical collars or improvised neck braces - keep the head still by hand",
    "Turning someone safely needs several people - get help",
    "Any numbness or weakness needs an ambulance - call {{num}}"
  ],
  "head-injury-2025": [
    "Anyone knocked out, even briefly, needs emergency assessment",
    "No alcohol or sedating drugs after a head injury",
    "Unequal pupils are an emergency",
    "Sleeping is fine, but check they can be woken normally - if hard to wake, call {{num}}"
  ],
  "heat-illness-2025": [
    "Heatstroke is life-threatening - call {{num}} and start cooling at once",
    "Don't give salt tablets or concentrated electrolyte solutions",
    "Don't use alcohol rubs to cool",
    "Don't give drinks to anyone confused or vomiting"
  ],
  "drowning-2025": [
    "Don't enter water unless you're a trained water rescuer",
    "Don't attempt to drain water from lungs - start rescue breaths immediately",
    "Only protect the neck if there was a diving accident or other obvious injury - don't let it delay breaths",
    "Anyone who needed rescue breaths, or who has a cough or breathlessness afterwards, needs hospital assessment"
  ],
  "overdose-naloxone-2025": [
    "Naloxone is temporary - overdose effects can return",
    "Don't leave person alone after giving naloxone",
    "Multiple doses may be needed - don't hesitate to repeat",
    "Don't delay CPR while looking for naloxone"
  ],
  "poisoning-2025": [
    "Never induce vomiting unless specifically told to by a poison centre or doctor",
    "Don't give activated charcoal unless directed by professionals",
    "Don't try to neutralize poisons with household substances",
    "Always bring the poison container or a photo of its label to hospital"
  ],
  "shock-2025": [
    "Shock is always life-threatening - call {{num}} immediately",
    "Don't give anything by mouth to person in shock",
    "Control bleeding first before treating for shock",
    "Don't raise the legs if there is any sign of injury or if it causes pain"
  ],
  "pediatric-emergencies-2025": [
    "Children can't be treated like small adults - different physiology",
    "Only give children medicines made for children, at the dose on the pack",
    "Children deteriorate quickly - early intervention critical",
    "Keep parents calm to keep child calm"
  ],
  "childbirth-2025": [
    "Don't pull on baby or cord during delivery",
    "Don't cut umbilical cord unless trained and have sterile equipment",
    "If complications arise, call {{num}} and prepare for transport",
    "Keep baby warm - newborns lose heat rapidly"
  ],
  "mental-health-2025": [
    "Don't promise absolute confidentiality - safety comes first",
    "Don't leave suicidal person alone",
    "Don't argue with delusions or hallucinations",
    "Don't transport potentially violent person alone"
  ],
  "electrical-injury-2025": [
    "Never touch a person who may still be in contact with electricity",
    "High voltage: stay well back until the power is confirmed off",
    "Don't use water near electrical sources",
    "Everyone with an electrical injury should be checked by a doctor"
  ],
  "eye-injury-2025": [
    "Never remove penetrating objects from eye",
    "Don't apply pressure to injured eye",
    "Don't use cotton swabs in eye",
    "Cover both eyes to prevent sympathetic movement"
  ],
  "dental-emergency-2025": [
    "Don't touch tooth root - handle crown only",
    "Don't scrub or use soap on avulsed tooth",
    "Don't let tooth dry out - store in milk or saliva",
    "Time is critical - 30 minutes for best outcome"
  ],
  "animal-bites-2025": [
    "Don't close animal bite wounds tightly",
    "All animal bites need medical evaluation for infection/rabies risk",
    "Don't ignore seemingly minor bites - infection risk high",
    "Wild animal bites require immediate rabies evaluation"
  ],
  "fire-emergency-2025": [
    "Don't use elevators during fire emergency",
    "Don't open hot doors - fire likely behind",
    "Don't re-enter building for belongings",
    "Don't fight fire larger than you - evacuate instead"
  ],
  "fire-safety-equipment-2025": [
    "Don't use water on electrical or grease fires",
    "Don't turn your back on fire after extinguishing",
    "Don't block fire exits or emergency equipment",
    "Wrong extinguisher type can spread fire"
  ]
};

const protocolNotes: Record<string, string[]> = {
  "cpr-2025": [
    "Hands-only CPR is effective for untrained bystanders",
    "If trained, provide 30 compressions followed by 2 rescue breaths",
    "Use an AED as soon as available - it will guide you",
    "Keep the rate at 100-120 per minute and let the chest fully recoil"
  ],
  "choking-2025": [
    "For infants, use back blows and chest thrusts only",
    "For pregnant women, use chest thrusts instead of abdominal thrusts",
    "If alone and choking, use chair back for self-administered thrusts",
    "If they can cough forcefully, encourage coughing and stay with them"
  ],
  "stroke-befast-2025": [
    "BE-FAST adds Balance and Eyes to the older FAST check",
    "Go to a hospital that treats stroke if one is available",
    "Clot-dissolving treatment is usually given within 4.5 hours of onset (up to 9 hours in selected patients), and clot removal up to 24 hours in selected patients - the sooner the better",
    "Even minor or passing symptoms need emergency assessment"
  ],
  "bleeding-control-2025": [
    "Stop the Bleed training is recommended for all citizens",
    "Firm direct pressure controls most bleeding",
    "Record the time a tourniquet was applied clearly"
  ],
  "heart-attack-2025": [
    "Women often have atypical heart attack symptoms",
    "Time to treatment is critical for heart muscle preservation",
    "Aspirin helps prevent further clot formation",
    "Calling an ambulance is safer than driving to hospital"
  ],
  "respiratory-distress-2025": [
    "Upright positioning makes breathing easier",
    "Anxiety and panic can worsen breathing difficulties",
    "Follow the person's asthma action plan for repeat inhaler doses",
    "Blue coloration indicates severe oxygen deprivation"
  ],
  "burns-2025": [
    "Cool running water is the most effective immediate treatment",
    "Pain level doesn't always match how deep the burn is",
    "Deep burns may need specialist treatment",
    "Cooling helps limit how deep the burn goes"
  ],
  "fractures-2025": [
    "Immobilization prevents further damage to surrounding tissues",
    "Open fractures have high infection risk and need hospital care",
    "Regular circulation checks catch a splint that is too tight",
    "Keeping the limb still reduces pain"
  ],
  "seizure-2025": [
    "Most seizures stop on their own within a few minutes",
    "A seizure lasting more than 5 minutes is a medical emergency",
    "Recovery time varies but confusion is normal",
    "Note seizure details for medical evaluation"
  ],
  "anaphylaxis-2025": [
    "Adrenaline (epinephrine) is the first and most important treatment",
    "Symptoms can return in biphasic reactions",
    "Antihistamines alone are not enough for anaphylaxis",
    "Even mild initial symptoms can rapidly progress"
  ],
  "hypothermia-2025": [
    "Gentle handling prevents dangerous heart rhythm disturbances",
    "Warming the core first is safer than warming arms and legs",
    "Severe hypothermia needs hospital rewarming",
    "Alcohol causes heat loss and impairs judgment"
  ],
  "diabetic-emergency-2025": [
    "Low blood sugar can become life-threatening quickly",
    "High blood sugar develops slowly but can be serious",
    "Diabetic ketoacidosis can cause fruity-smelling breath",
    "Follow the 15-15 rule for low blood sugar"
  ],
  "trauma-assessment-2025": [
    "ABCDE is the standard order for checking an injured person",
    "Life-threatening problems are found and treated first",
    "A systematic approach prevents missing injuries",
    "Start again from the top if they get worse"
  ],
  "spinal-injury-2025": [
    "Spinal cord injury can occur without fracture",
    "Numbness or weakness may be subtle at first",
    "Rigid collars are no longer recommended for first aiders",
    "An open airway always takes priority over protecting the neck"
  ],
  "head-injury-2025": [
    "Symptoms can appear hours later - someone should stay with them",
    "Red flags: worsening headache, repeated vomiting, confusion, seizure, weakness",
    "People on blood thinners need medical assessment after any head injury",
    "Being hard to wake is a warning sign - normal sleep is not"
  ],
  "heat-illness-2025": [
    "Rapid cooling is what saves lives in heatstroke",
    "Older adults and young children are at highest risk",
    "Some medications impair heat regulation",
    "Sweating does not rule out heatstroke"
  ],
  "drowning-2025": [
    "Drowning is often silent - victims can't call for help",
    "In drowning the problem is lack of oxygen, so rescue breaths matter",
    "Hands-only CPR is still better than nothing",
    "Anyone who needed rescue breaths must be assessed in hospital"
  ],
  "overdose-naloxone-2025": [
    "Strong opioids such as fentanyl may need more than one naloxone dose",
    "Naloxone only works on opioid overdoses but does no harm otherwise",
    "Person may become agitated when naloxone takes effect",
    "Withdrawal symptoms are unpleasant but rarely dangerous"
  ],
  "poisoning-2025": [
    "Poison centres can tell you whether hospital care is needed",
    "Keep medicines and chemicals locked away and in original containers",
    "Time since ingestion affects treatment options",
    "Bring the container or a photo of the label"
  ],
  "shock-2025": [
    "Recognising shock early and calling for help matters most",
    "Shock can worsen quickly even if the person seems stable",
    "Stopping bleeding is the main first-aid treatment for blood-loss shock",
    "Keep them lying down and warm"
  ],
  "pediatric-emergencies-2025": [
    "Children have faster heart rates and breathing than adults",
    "Pediatric Assessment Triangle gives rapid overall picture",
    "Weight-based dosing prevents medication errors",
    "Calm parents help keep the child calm"
  ],
  "childbirth-2025": [
    "Most deliveries are normal and uncomplicated",
    "Baby's head is largest part - once delivered, the rest usually follows quickly",
    "A cord around the neck is common and usually manageable",
    "Immediate skin-to-skin contact helps temperature regulation"
  ],
  "mental-health-2025": [
    "De-escalation techniques work better than confrontation",
    "Asking directly about suicide does not put the idea in someone's head",
    "Mental health crises often involve medical conditions",
    "Safety assessment must include weapons and means"
  ],
  "electrical-injury-2025": [
    "Electrical injuries can cause delayed heart rhythm problems",
    "Entry and exit wounds may be far apart",
    "Internal damage can be worse than the skin burns suggest",
    "High voltage (above 1000V) injuries need specialist care"
  ],
  "eye-injury-2025": [
    "Chemical burns require immediate and prolonged irrigation",
    "Sympathetic movement means both eyes move together",
    "Time is critical in chemical burns - start flushing at once, don't wait for transport",
    "Even minor eye injuries can cause significant vision loss"
  ],
  "dental-emergency-2025": [
    "Tooth survival decreases rapidly after 30 minutes",
    "Milk is better storage medium than water",
    "Primary teeth (baby teeth) should not be reimplanted",
    "Root surface damage occurs quickly when tooth dries"
  ],
  "animal-bites-2025": [
    "Animal bites carry a high infection risk",
    "Cat bites are more likely to cause infection than dog bites",
    "Hand bites require prompt medical attention",
    "Rabies risk varies by animal type and region"
  ],
  "fire-emergency-2025": [
    "RACE gives a simple order: Rescue, Alert, Confine, Extinguish",
    "Smoke is more dangerous than flames in most fires",
    "Fire spreads very fast - get out early",
    "Closed doors can contain fire for significant time"
  ],
  "fire-safety-equipment-2025": [
    "ABC extinguishers handle most common fire types",
    "Fire extinguishers are first aid for fire - not firefighting",
    "Keep sprinkler heads and emergency lights unblocked",
    "Regular inspection and maintenance prevents equipment failure"
  ]
};

const quickTips: Record<string, string[]> = {
  "cpr-2025": [
    "Push hard, push fast, minimize interruptions",
    "Think 'Stayin' Alive' song tempo (100-120 BPM)",
    "Switch rescuers every 2 minutes to maintain quality"
  ],
  "choking-2025": [
    "Encourage coughing if they can make sounds",
    "5 back blows, then 5 abdominal thrusts, repeat",
    "If unconscious, start CPR immediately"
  ],
  "stroke-befast-2025": [
    "BE-FAST: Balance, Eyes, Face, Arms, Speech, Time",
    "ANY sign = call {{num}} immediately",
    "Note exact time symptoms started"
  ],
  "bleeding-control-2025": [
    "Firm direct pressure on the wound",
    "Life-threatening limb bleeding: tourniquet straight away",
    "Add dressings on top, don't remove them"
  ],
  "heart-attack-2025": [
    "Don't wait for 'classic' symptoms",
    "Aspirin (adults only, if safe): chew it",
    "Call an ambulance rather than driving"
  ],
  "respiratory-distress-2025": [
    "Position upright for easier breathing",
    "Stay calm to reduce anxiety",
    "Use their own prescribed inhaler if available"
  ],
  "burns-2025": [
    "Cool running water for at least 20 minutes",
    "Remove jewelry before swelling starts",
    "Cover loosely with cling film"
  ],
  "fractures-2025": [
    "Don't move unless absolutely necessary",
    "Support the injury in the position found",
    "Check circulation every 15 minutes"
  ],
  "seizure-2025": [
    "Clear area of dangerous objects",
    "Time the seizure duration",
    "Turn on side after seizure ends"
  ],
  "anaphylaxis-2025": [
    "Use the adrenaline auto-injector immediately",
    "Call {{num}} even if symptoms improve",
    "Sit up if breathing is hard, lie flat if faint"
  ],
  "hypothermia-2025": [
    "Handle very gently",
    "Warm the core, not extremities",
    "Get to medical care quickly"
  ],
  "diabetic-emergency-2025": [
    "Give sugar if conscious and low blood sugar",
    "Call {{num}} if unconscious",
    "Check for medical alert bracelet"
  ],
  "trauma-assessment-2025": [
    "Systematic ABCDE approach",
    "Scene safety always first",
    "Control bleeding before moving on"
  ],
  "spinal-injury-2025": [
    "Keep the head still with your hands",
    "Airway before neck",
    "Don't move unless necessary"
  ],
  "head-injury-2025": [
    "Watch for red-flag signs",
    "Knocked out, even briefly: call {{num}}",
    "Check they can be woken normally"
  ],
  "heat-illness-2025": [
    "Cold water up to the neck cools fastest",
    "Any confusion in the heat = call {{num}}",
    "Cool for 15 minutes or until confusion clears"
  ],
  "drowning-2025": [
    "Reach or throw before going",
    "5 rescue breaths, then CPR 30:2",
    "Keep them warm"
  ],
  "overdose-naloxone-2025": [
    "Call {{num}}",
    "Not breathing normally: start CPR",
    "Give naloxone if you have it"
  ],
  "poisoning-2025": [
    "Call {{poison}}",
    "Don't induce vomiting",
    "Bring poison container"
  ],
  "shock-2025": [
    "Control bleeding first",
    "Lie them down and keep them warm",
    "Call {{num}} immediately"
  ],
  "pediatric-emergencies-2025": [
    "Age-appropriate vital signs are different",
    "Keep parents calm to calm child",
    "Weight-based medication dosing"
  ],
  "childbirth-2025": [
    "Support head, don't pull baby",
    "Keep baby warm immediately",
    "Call {{num}} early"
  ],
  "mental-health-2025": [
    "Stay calm and speak slowly",
    "Ask directly about suicide",
    "Don't leave high-risk person alone"
  ],
  "electrical-injury-2025": [
    "Turn off power first - high voltage: stay back",
    "Check breathing, be ready for CPR",
    "All electrical injuries need evaluation"
  ],
  "eye-injury-2025": [
    "Chemical burns = immediate flushing",
    "Don't remove embedded objects",
    "Cover both eyes"
  ],
  "dental-emergency-2025": [
    "Handle tooth by crown only",
    "30 minutes critical for reimplantation",
    "Store in milk if can't reinsert"
  ],
  "animal-bites-2025": [
    "Wash with soap and running water for 15 minutes",
    "All bites need medical evaluation",
    "Note details about the animal"
  ],
  "fire-emergency-2025": [
    "RACE: Rescue, Alert, Confine, Extinguish",
    "Stay low in smoke",
    "Never use elevators"
  ],
  "fire-safety-equipment-2025": [
    "PASS technique for extinguishers",
    "Match extinguisher type to fire",
    "ABC handles most fires"
  ]
};

// Comprehensive protocol data for detailed protocols
const comprehensiveProtocols: Record<string, Step[]> = {
  "pediatric-emergencies-2025": [
    {
      title: "Pediatric Assessment Triangle",
      description: "Assess appearance (alertness, muscle tone, consolability), work of breathing (respiratory rate, effort, sounds), circulation (skin color). This gives a quick overall picture.",
      important: true,
      duration: "30 seconds",
      tips: ["Appearance most important", "Normal child = alert and consolable", "Trust parental concerns"]
    },
    {
      title: "Age-Specific Vital Signs",
      description: "Infant (0-1yr): HR 100-160, RR 30-60. Toddler (1-3yr): HR 90-150, RR 24-40. Preschool (3-6yr): HR 80-140, RR 22-34. School age (6-12yr): HR 70-120, RR 18-30.",
      important: true,
      duration: "1 minute",
      tips: ["Age affects normal values", "Faster rates normal in children", "Crying affects all measurements"]
    },
    {
      title: "Airway Management",
      description: "A small child's head is proportionally larger - a folded towel under the shoulders helps keep the airway straight. Smaller airways block easily. Avoid tipping the head too far back in infants.",
      important: true,
      duration: "Variable",
      tips: ["Neutral position best", "Smaller airways = easier obstruction", "Infants: head level, not tilted far back"]
    },
    {
      title: "Family-Centered Care",
      description: "Keep calm parent with child when possible. Explain what you are doing in age-appropriate language. Use comfort items (toys, blankets). A parent's presence often calms the child.",
      important: false,
      duration: "Throughout care",
      tips: ["Calm parent = calm child", "Use simple language", "Comfort items help"]
    },
    {
      title: "Special Considerations",
      description: "Children can seem fine and then get worse suddenly - call {{num}} early. Medicines must be dosed by weight. Children lose body heat faster than adults, so keep them warm.",
      important: true,
      duration: "Throughout care",
      tips: ["Sudden decline possible", "Weight-based dosing", "Prevent heat loss"]
    }
  ],
  "childbirth-2025": [
    {
      title: "Assess Labor Progress",
      description: "Call {{num}}. Check if baby's head is visible (crowning). If delivery is imminent and there is no time for transport, prepare for emergency delivery. Contractions less than 2 minutes apart mean delivery is likely soon.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Crowning = delivery imminent", "Frequent contractions = advanced labor", "Call for help early"]
    },
    {
      title: "Prepare for Delivery",
      description: "Wash hands, put on gloves if available. Position mother with knees drawn up. Place clean towels or sheets under mother. Have warm blankets ready for baby.",
      important: true,
      duration: "2-3 minutes",
      tips: ["Clean hands essential", "Warm environment for baby", "Clean materials only"]
    },
    {
      title: "Support Baby's Head",
      description: "As head emerges, support it gently with hands. Don't pull on baby. Check for umbilical cord around neck - if present, try to slip over head or loop over shoulders.",
      important: true,
      duration: "During delivery",
      tips: ["Support, don't pull", "Let natural process occur", "Check for cord around neck"]
    },
    {
      title: "Deliver Shoulders and Body",
      description: "After head delivers, support as shoulders emerge - upper shoulder first, then lower. Once shoulders out, rest of body follows quickly. Be ready to catch baby.",
      important: true,
      duration: "1-2 minutes",
      tips: ["Upper shoulder first", "Body comes quickly", "Be ready to catch"]
    },
    {
      title: "Immediate Newborn Care",
      description: "Dry the baby straight away and place skin-to-skin on the mother's chest, covered. If the baby is not breathing or crying after drying and rubbing the back, tell the {{num}} dispatcher - they will guide you through newborn breaths.",
      important: true,
      duration: "First few minutes",
      tips: ["Dry and keep warm", "Rub the back to stimulate", "Follow the dispatcher"]
    }
  ],
  "mental-health-2025": [
    {
      title: "Ensure Safety First",
      description: "Assess for immediate danger to self or others. Remove potential weapons or harmful objects if safe. Keep a safe distance if the person appears agitated. Call {{num}} if there is immediate danger.",
      important: true,
      duration: "Immediate",
      tips: ["Safety first always", "Remove weapons/harmful objects", "Keep safe distance"]
    },
    {
      title: "Use De-escalation Techniques",
      description: "Speak calmly and slowly. Use non-threatening body language. Listen actively without judgment. Avoid arguing or confronting delusions. Show empathy and respect.",
      important: true,
      duration: "Throughout interaction",
      tips: ["Calm voice and posture", "Listen without judgment", "Don't argue with delusions"]
    },
    {
      title: "Ask About Suicide",
      description: "Ask directly: 'Are you thinking about killing yourself?' Ask whether they have a plan and the means. Previous attempts increase risk. Don't leave a high-risk person alone.",
      important: true,
      duration: "5-10 minutes",
      tips: ["Ask directly about suicide", "Ask about plan and means", "Don't leave alone if high risk"]
    },
    {
      title: "Provide Support and Resources",
      description: "Acknowledge their feelings. Offer hope that help is available. Help them contact a crisis line: {{crisis}}. Stay with the person until professional help arrives. Don't promise confidentiality.",
      important: true,
      duration: "Until help arrives",
      tips: ["Acknowledge feelings", "Offer hope", "Stay with person"]
    },
    {
      title: "Arrange Safe Transport",
      description: "Call {{num}} if there is immediate danger. Family or friends can take them to care if risk is low and they agree to go. Don't transport alone if there are any safety concerns.",
      important: true,
      duration: "Variable",
      tips: ["Immediate danger = call", "Voluntary transport if safe", "Don't transport alone"]
    }
  ],
  "electrical-injury-2025": [
    {
      title: "Ensure Electrical Safety",
      description: "Household (low voltage): switch off at the mains or unplug before touching the person; if you can't, don't touch them. High voltage (power lines, substations, railways): do not approach - stay well back and keep others away until the power is confirmed off. Call {{num}}.",
      important: true,
      duration: "Before approaching",
      tips: ["Turn off power first", "Don't touch until safe", "High voltage: stay well back"]
    },
    {
      title: "Check for Cardiac Arrest",
      description: "Electric shock can stop the heart. Once it is safe, check whether they respond and are breathing normally. If not, start CPR and use an AED as soon as one arrives.",
      important: true,
      duration: "Immediately after exposure",
      tips: ["Check breathing", "Be ready for CPR", "Use an AED"]
    },
    {
      title: "Assess for Burns",
      description: "Look for entry and exit burn wounds. High voltage can cause internal burns along the current's path. Burns may be deeper than they appear.",
      important: true,
      duration: "2-3 minutes",
      tips: ["Look for entry/exit wounds", "Internal burns possible", "May be deeper than visible"]
    },
    {
      title: "Monitor for Complications",
      description: "Watch breathing and responsiveness closely. Check for injuries from falls or strong muscle contractions. Be ready for CPR if they collapse.",
      important: true,
      duration: "Until medical care",
      tips: ["Watch breathing", "Check for fractures", "Monitor closely"]
    },
    {
      title: "Provide Burn Care",
      description: "Cool burns with running water, then cover loosely with a clean dressing. Don't use ice or creams. Treat for shock if severe burns are present. All electrical injuries need medical evaluation.",
      important: true,
      duration: "Until EMS arrives",
      tips: ["Cool water for burns", "No ice or creams", "All need medical evaluation"]
    }
  ],
  "eye-injury-2025": [
    {
      title: "Assess Type of Eye Injury",
      description: "Chemical burns: immediate flushing priority. Foreign body: don't remove if embedded. Blunt trauma: check for vision changes. Penetrating injury: don't remove object, stabilize.",
      important: true,
      duration: "30 seconds",
      tips: ["Type determines treatment", "Don't remove embedded objects", "Chemical = immediate flush"]
    },
    {
      title: "Chemical Eye Burns",
      description: "Flush immediately with clean water for 20+ minutes. Hold eyelids open during flushing. Flush from nose side toward ear. Continue flushing en route to hospital.",
      important: true,
      duration: "20+ minutes",
      tips: ["Immediate flushing priority", "Hold lids open", "Flush nose to ear"]
    },
    {
      title: "Foreign Body in Eye",
      description: "Don't rub eye or try to remove object. If small particle, try gentle eye irrigation. If embedded object, stabilize with bulky dressing around it. Cover both eyes to prevent movement.",
      important: true,
      duration: "Variable",
      tips: ["Don't rub or remove", "Stabilize embedded objects", "Cover both eyes"]
    },
    {
      title: "Penetrating Eye Injury",
      description: "Don't remove object. Stabilize object with bulky dressing taped around it. Cover uninjured eye to prevent sympathetic movement. Keep person calm and still. Call {{num}}.",
      important: true,
      duration: "Until medical care",
      tips: ["Never remove penetrating object", "Stabilize object", "Cover both eyes"]
    },
    {
      title: "General Eye Care",
      description: "Don't apply pressure to injured eye. Give nothing by mouth in case surgery needed. Transport sitting up if possible. Reassure person - anxiety worsens pain.",
      important: true,
      duration: "Until medical care",
      tips: ["No pressure on eye", "Nothing by mouth", "Sit upright if possible"]
    }
  ],
  "dental-emergency-2025": [
    {
      title: "Tooth Avulsion (Knocked Out)",
      description: "Find tooth, handle by crown only (don't touch root). If dirty, rinse gently with milk or saline. If it is an adult tooth, try to reinsert it in the socket. If not, store in milk or saliva.",
      important: true,
      duration: "Immediate action needed",
      tips: ["Handle crown only", "Rinse with milk", "Reinsert or store properly"]
    },
    {
      title: "Dental Fractures",
      description: "Save any tooth fragments in milk. Rinse mouth gently with warm water. Apply cold compress to face to reduce swelling. Avoid hot/cold foods and drinks.",
      important: true,
      duration: "Until dental care",
      tips: ["Save fragments", "Gentle rinse", "Cold compress outside"]
    },
    {
      title: "Control Oral Bleeding",
      description: "Rinse mouth gently to remove debris, without disturbing clots. Apply direct pressure with gauze or clean cloth. Have person bite down on gauze for 10-15 minutes.",
      important: true,
      duration: "Until bleeding stops",
      tips: ["Gentle rinse first", "Direct pressure", "Bite on gauze"]
    },
    {
      title: "Manage Pain and Swelling",
      description: "Over-the-counter pain relief can be taken as directed on the pack. Apply cold compress to outside of face for 20 minutes on, 20 minutes off. Don't apply heat.",
      important: false,
      duration: "As needed",
      tips: ["Follow the pack directions", "Cold compress outside", "No heat application"]
    },
    {
      title: "Seek Urgent Dental Care",
      description: "Avulsed teeth have best outcome if reimplanted within 30 minutes. Call dentist immediately. If unavailable, go to emergency room. Time is critical for tooth survival.",
      important: true,
      duration: "Within 30 minutes",
      tips: ["30 minutes critical", "Call dentist first", "ER if dentist unavailable"]
    }
  ],
  "animal-bites-2025": [
    {
      title: "Control Bleeding",
      description: "Apply direct pressure with clean cloth. Don't close wound tightly - animal bites need drainage. Clean hands before and after care.",
      important: true,
      duration: "Until bleeding controlled",
      tips: ["Direct pressure", "Don't close tightly", "Clean hands"]
    },
    {
      title: "Wash the Wound Thoroughly",
      description: "Wash the wound with soap and plenty of running water for 15 minutes, as soon as possible. Don't scrub vigorously. Pat dry with a clean cloth.",
      important: true,
      duration: "15 minutes",
      tips: ["Soap and running water", "15 minutes", "Don't scrub hard"]
    },
    {
      title: "Assess Rabies Risk",
      description: "Higher risk: wild animals (bats, raccoons, skunks, foxes), stray animals, unprovoked attacks. Lower risk: domestic pets with current vaccinations. Note details about the animal.",
      important: true,
      duration: "Assessment",
      tips: ["Wild animals high risk", "Note animal details", "Vaccination status matters"]
    },
    {
      title: "Apply Antibiotic Ointment",
      description: "Apply thin layer of antibiotic ointment if available. Cover with sterile bandage. Don't tape edges tightly closed. Change dressing daily.",
      important: false,
      duration: "During dressing",
      tips: ["Thin layer ointment", "Loose bandage", "Change daily"]
    },
    {
      title: "Seek Medical Care",
      description: "All animal bites need medical evaluation. Deep punctures, hand/face bites, or high rabies risk need immediate care. May need antibiotics, tetanus shot, or rabies treatment.",
      important: true,
      duration: "Within hours",
      tips: ["All bites need evaluation", "Deep/face bites urgent", "May need shots"]
    }
  ],
  "fire-emergency-2025": [
    {
      title: "Rescue - Remove from Danger",
      description: "Remove people from immediate fire danger if safe to do so. Stay low to avoid smoke. Feel doors before opening - hot door = fire behind. Use stairs, never elevators.",
      important: true,
      duration: "Immediate",
      tips: ["Stay low in smoke", "Feel doors first", "Stairs only, no elevators"]
    },
    {
      title: "Alert - Activate Fire Alarm",
      description: "Pull nearest fire alarm. Call {{num}} and report 'fire' with exact location. Notify others in building. Use voice commands: 'Fire! Get out now!'",
      important: true,
      duration: "Immediately after rescue",
      tips: ["Pull alarm first", "Call {{num}}", "Shout 'Fire!'"]
    },
    {
      title: "Confine - Close Doors",
      description: "Close doors behind you to slow fire spread. Don't lock doors. If safe, close doors to fire area. This buys time for evacuation and firefighting.",
      important: true,
      duration: "During evacuation",
      tips: ["Close doors to slow spread", "Don't lock", "Slows fire progress"]
    },
    {
      title: "Extinguish - If Safe and Small",
      description: "Only fight fire if: escape route clear, fire is small, you know how to use extinguisher. PASS method: Pull pin, Aim at base, Squeeze handle, Sweep side to side.",
      important: false,
      duration: "Only if very small fire",
      tips: ["Only if escape route clear", "PASS method", "Aim at base of flames"]
    },
    {
      title: "Evacuate - Get Out and Stay Out",
      description: "Use nearest safe exit. Go to designated meeting point. Account for all people. Don't re-enter building. Give information to fire department when they arrive.",
      important: true,
      duration: "Until all clear",
      tips: ["Use nearest exit", "Go to meeting point", "Never re-enter"]
    }
  ],
  "fire-safety-equipment-2025": [
    {
      title: "Fire Extinguisher Types",
      description: "Class A: ordinary combustibles (wood, paper). Class B: flammable liquids (gasoline/petrol, paint, solvents). Class C: electrical fires. Class D: metals. Class K: cooking oils. ABC extinguishers handle most fires. These are US letters; other countries label some classes differently, so read the label on the extinguisher.",
      important: true,
      duration: "Know before emergency",
      tips: ["ABC handles most fires", "Match type to fire", "Wrong type can spread fire"]
    },
    {
      title: "PASS Technique",
      description: "Pull the pin. Aim at base of flames, not the top. Squeeze handle to discharge. Sweep from side to side at base of fire. Stay 6-8 feet away from fire.",
      important: true,
      duration: "During use",
      tips: ["Aim at base, not flames", "Stay 6-8 feet back", "Sweep motion"]
    },
    {
      title: "Fire Sprinkler Systems",
      description: "Don't block sprinkler heads with storage. Each head activates individually when heated. Water damage is less than fire damage. Don't paint over sprinkler heads.",
      important: true,
      duration: "Ongoing awareness",
      tips: ["Don't block heads", "Individual activation", "Don't paint heads"]
    },
    {
      title: "Emergency Lighting",
      description: "Test regularly using the test button. Don't cover or block emergency lights. Replace or repair any light that is dim or not working.",
      important: false,
      duration: "Regular testing",
      tips: ["Test regularly", "Replace if dim", "Don't block lights"]
    },
    {
      title: "Fire Blankets",
      description: "For small clothing fires or grease fires. Turn off heat source first. Pull blanket out quickly. Cover fire completely. Leave in place until cool. Don't peek underneath.",
      important: true,
      duration: "During use",
      tips: ["Turn off heat first", "Cover completely", "Leave until cool"]
    }
  ]
};

const tel = (n: string) => `tel:${n.replace(/[\s-]/g, "")}`;

export default function ProtocolDetail() {
  const { id = "" } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const cname = useCountryName();
  const country = useCountry();
  const [done, setDone] = useState<Set<number>>(() => new Set());

  const protocol = emergencyProtocols.find((p) => p.id === id);
  if (!protocol) {
    return (
      <section className="container mx-auto px-5 pt-16">
        <p className="eyebrow text-primary">404</p>
        <h1 className="font-display font-extrabold uppercase text-[clamp(36px,6vw,72px)] leading-[0.92] mt-3">{t("protocols.notFound", { defaultValue: "Protocol not found" })}</h1>
        <Link href="/emergency" transition className="press mt-8 inline-flex items-center gap-2 h-12 px-6 rounded-full bg-foreground text-background font-semibold">
          {t("buttons.returnToProtocols", "Return to Protocols")}
        </Link>
      </section>
    );
  }

  const norm = id.replace(/-/g, "");
  const { icon: Icon, urgent } = metaFor(id);

  // country-specific numbers for the call bar and the {{num}} / {{poison}} / {{crisis}} placeholders
  const kind = (k: Kind) => t(`v2.kind.${k}`, kindLabel[k]);
  const main = country.nums[0];
  const poison = country.nums.find((n) => n.kind === "poison");
  const crisis = country.nums.find((n) => n.kind === "crisis");
  const vars = {
    num: main.number,
    poison: poison ? `${poison.number} (${kind("poison")})` : `${main.number} (${kind(main.kind)})`,
    crisis: crisis ? `${crisis.number} (${kind("crisis")})` : `${main.number} (${kind(main.kind)})`,
  };
  // extra number worth showing next to the main one on this page
  const extra = id === "poisoning-2025" ? poison : id === "mental-health-2025" ? crisis : undefined;
  const MainIcon = kindIcon[main.kind];

  const steps = comprehensiveProtocols[id] || protocolSteps[id] || extraSteps[id] || [];
  // protocolExtras.<id>.w1 / n1 / t1: translated warnings, notes and quick tips, English as fallback
  const tx = (list: string[] | undefined, p: string) =>
    (list || []).map((s, i) => t(`protocolExtras.${norm}.${p}${i + 1}`, { defaultValue: s, ...vars }));
  const warnings = tx(protocolWarnings[id] || extraWarnings[id], "w");
  const notes = tx(protocolNotes[id], "n");
  const tips = tx(quickTips[id] || extraTips[id], "t");

  const title = t(`protocolTitles.${norm}`, protocol.title);
  const description = t(`protocolDescriptions.${norm}`, protocol.description);

  const toggle = (i: number) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });

  const callLabel = t("v2.callNumber", { defaultValue: "Call {{num}}", num: main.number });

  return (
    <article className="container mx-auto px-5 pt-8 md:pt-12">
      <button type="button" onClick={() => window.history.back()}
        className="press inline-flex items-center gap-2 h-10 pl-3 pr-4 rounded-full border border-border text-sm font-semibold hover:border-foreground transition-colors">
        <ArrowLeft className="w-4 h-4" />{t("common.back", "Back")}
      </button>

      {/* header */}
      <header className="mt-8 md:mt-10 grid gap-6 md:grid-cols-[auto_1fr] md:items-end">
        <span className={`grid place-items-center w-20 h-20 md:w-28 md:h-28 rounded-[26px] ${urgent ? "bg-primary/10 text-primary" : "bg-muted text-foreground"}`}
          style={{ viewTransitionName: `p-${id}` }}>
          <Icon className="w-10 h-10 md:w-14 md:h-14" />
        </span>
        <div className="min-w-0">
          <p className={`eyebrow fade-in ${urgent ? "text-primary" : "text-muted-foreground"}`}>
            {urgent ? t("v2.callFirstEyebrow", "Emergency - call first") : t("v2.firstAid", "First aid")}
            <span className="text-muted-foreground"> / {t(`v2.cat.${protocol.category}`, protocol.category)}</span>
          </p>
          <h1 className="font-display font-extrabold uppercase leading-[0.9] tracking-tight text-[clamp(34px,6.5vw,92px)] mt-3 break-words hyphens-auto">
            <span className="line-mask"><span style={{ "--d": "80ms" } as CSSProperties}>{title}</span></span>
          </h1>
        </div>
      </header>
      <p className="fade-in mt-6 max-w-3xl text-lg text-muted-foreground" style={{ "--d": "260ms" } as CSSProperties}>{description}</p>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] mt-10 md:mt-14 items-start">
        <div className="min-w-0">
          {/* at a glance */}
          {tips.length > 0 && (
            <section className="fade-in rounded-[28px] bg-foreground text-background p-6 md:p-8" style={{ "--d": "340ms" } as CSSProperties}>
              <p className="eyebrow opacity-70">{t("protocols.quickReferenceTips", "Quick Reference Tips")}</p>
              <ul className="mt-5 grid gap-4 md:grid-cols-3">
                {tips.map((tip, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="font-display font-bold tnum text-primary text-lg leading-6">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-medium leading-6">{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* steps */}
          {steps.length > 0 && (
            <section className="mt-14">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                  <p className="eyebrow text-primary tnum">
                    {t("v2.stepsDone", { defaultValue: "{{done}} of {{total}} done", done: done.size, total: steps.length })}
                  </p>
                  <h2 className="reveal font-display font-extrabold uppercase text-[clamp(30px,4.5vw,56px)] leading-[0.92] mt-2">{t("protocols.stepByStep", "Step-by-Step Protocol")}</h2>
                </div>
                {done.size > 0 && (
                  <button type="button" onClick={() => setDone(new Set())}
                    className="press inline-flex items-center gap-2 h-10 px-4 rounded-full border border-border text-sm font-semibold hover:border-foreground transition-colors">
                    <RotateCcw className="w-4 h-4" />{t("v2.resetSteps", "Reset")}
                  </button>
                )}
              </div>

              <ol className="grid gap-3">
                {steps.map((step, index) => {
                  const n = index + 1;
                  const key = `protocolSteps.${norm}.${step.k ?? `step${n}`}`;
                  const stepTitle = t(`${key}.title`, { defaultValue: step.title, ...vars });
                  const stepDescription = t(`${key}.description`, { defaultValue: step.description, ...vars });
                  const stepDuration = t(`${key}.duration`, { defaultValue: step.duration, ...vars });
                  const stepTips = [1, 2, 3]
                    .map((j) => t(`${key}.tip${j}`, { defaultValue: step.tips[j - 1] ?? "", ...vars }))
                    .filter(Boolean);
                  const isDone = done.has(index);
                  return (
                    <li key={key} className={`reveal rounded-[22px] border p-5 md:p-7 grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 md:gap-x-8 transition-[opacity,border-color,background-color] duration-300 ${isDone ? "border-border bg-muted/40 opacity-60" : "border-border bg-card"}`}>
                      <span aria-hidden className={`font-display font-extrabold tnum leading-[0.85] text-[56px] md:text-[80px] ${isDone ? "text-muted-foreground line-through decoration-2" : step.important ? "text-primary" : "text-muted-foreground"}`}>
                        {String(n).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="min-w-0 [overflow-wrap:anywhere] font-display font-bold text-xl md:text-2xl leading-tight">
                            <span className="sr-only">{t("protocols.stepNumber", { number: n, defaultValue: `Step ${n}` })}: </span>
                            {stepTitle}
                          </h3>
                          <button type="button" onClick={() => toggle(index)} aria-pressed={isDone}
                            aria-label={isDone ? t("v2.markUndone", "Mark step as not done") : t("v2.markDone", "Mark step as done")}
                            className={`press shrink-0 grid place-items-center w-11 h-11 rounded-full border-2 transition-colors ${isDone ? "bg-primary border-primary text-primary-foreground" : "border-border hover:border-foreground"}`}>
                            <Check className="w-5 h-5" />
                          </button>
                        </div>
                        {stepDuration && (
                          <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            <Clock className="w-3.5 h-3.5" />{stepDuration}
                          </p>
                        )}
                        <p className="mt-3 text-base md:text-lg leading-relaxed">{stepDescription}</p>
                        {stepTips.length > 0 && (
                          <ul className="mt-4 flex flex-wrap gap-2" aria-label={t("protocols.keyPoints", "Key Points")}>
                            {stepTips.map((tip, ti) => (
                              <li key={ti} className="rounded-full bg-muted px-3 py-1.5 text-sm">{tip}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          {/* warnings */}
          {warnings.length > 0 && (
            <section className="reveal mt-10 rounded-[22px] border-2 border-primary/50 bg-primary/5 p-6 md:p-8">
              <h2 className="flex items-center gap-3 font-display font-bold text-2xl text-primary">
                <TriangleAlert className="w-6 h-6 shrink-0" />{t("protocols.warnings", "Important Warnings")}
              </h2>
              <ul className="mt-5 grid gap-3">
                {warnings.map((w, i) => (
                  <li key={i} className="flex items-start gap-3 font-medium">
                    <span aria-hidden className="mt-2 w-2 h-2 rounded-full bg-primary shrink-0" />{w}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* notes */}
          {notes.length > 0 && (
            <section className="reveal mt-4 rounded-[22px] border border-border bg-card p-6 md:p-8">
              <h2 className="flex items-center gap-3 font-display font-bold text-2xl">
                <Info className="w-6 h-6 shrink-0 text-muted-foreground" />{t("protocols.additionalNotes", "Additional Notes")}
              </h2>
              <ul className="mt-5 grid gap-3 text-muted-foreground">
                {notes.map((note, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span aria-hidden className="mt-2 w-1.5 h-1.5 rounded-full bg-muted-foreground shrink-0" />{note}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
            {t("v2.detailDisclaimer", "First-aid guidance for the public, not a substitute for training or for the instructions of the emergency dispatcher.")}
          </p>

          <Link href="/emergency" transition
            className="press group mt-8 inline-flex items-center gap-3 h-14 pl-6 pr-2 rounded-full bg-foreground text-background font-semibold">
            {t("buttons.returnToProtocols", "Return to Protocols")}
            <span className="grid place-items-center w-10 h-10 rounded-full bg-primary text-white transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:translate-x-1"><ArrowUpRight className="w-5 h-5" /></span>
          </Link>

          {/* mobile / tablet: call bar pinned above the bottom navigation */}
          <div className="lg:hidden sticky z-30 mt-8 bottom-[calc(96px+env(safe-area-inset-bottom))]">
            <a href={tel(main.number)}
              className="press flex items-center gap-4 rounded-full bg-primary text-primary-foreground pl-2 pr-6 h-16 shadow-[0_20px_50px_-15px_hsl(var(--primary)/0.8)]">
              <span className="sonar grid place-items-center w-12 h-12 rounded-full bg-white text-primary shrink-0"><Phone className="w-5 h-5" /></span>
              <span className="min-w-0 flex-1">
                <span className="block font-display font-extrabold tnum text-xl leading-none">{callLabel}</span>
                <span className="block text-xs font-medium opacity-90 truncate mt-1">{kind(main.kind)} / {cname(country)}</span>
              </span>
            </a>
            {extra && (
              <a href={tel(extra.number)} className="press mt-2 flex items-center justify-between gap-3 rounded-full bg-foreground text-background px-5 h-12 text-sm font-semibold">
                <span className="truncate">{kind(extra.kind)}</span><span className="tnum">{extra.number}</span>
              </a>
            )}
          </div>
        </div>

        {/* desktop: sticky side call card */}
        <aside className="hidden lg:block sticky top-24">
          <div className="fade-in rounded-[28px] bg-primary text-primary-foreground p-6 shadow-[0_30px_80px_-30px_hsl(var(--primary)/0.8)]" style={{ "--d": "380ms" } as CSSProperties}>
            <p className="eyebrow opacity-85">{t("v2.callFirst", "Call first")}</p>
            <a href={tel(main.number)} className="press group mt-5 flex items-center gap-4">
              <span className="sonar grid place-items-center w-16 h-16 rounded-full bg-white text-primary shrink-0 transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:rotate-[-12deg]">
                <Phone className="w-7 h-7" />
              </span>
              <span className="min-w-0">
                <span className="block font-display font-extrabold tnum text-[56px] leading-none">{main.number}</span>
                <span className="mt-1 flex items-center gap-1.5 text-sm font-medium opacity-90"><MainIcon className="w-4 h-4" />{kind(main.kind)}</span>
              </span>
              <span className="sr-only">{callLabel}</span>
            </a>
            {extra && (
              <a href={tel(extra.number)} className="press mt-5 flex items-center justify-between gap-3 rounded-2xl bg-white/12 hover:bg-white/20 transition-colors p-3">
                <span className="text-sm font-medium">{kind(extra.kind)}</span>
                <span className="font-bold tnum">{extra.number}</span>
              </a>
            )}
            <div className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between gap-3 text-sm">
              <span className="opacity-90">{cname(country)}</span>
              <Link href="/contacts" transition className="press inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline">
                {t("v2.allNumbers", "All numbers")}<ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
      <div className="h-10" />
    </article>
  );
}
