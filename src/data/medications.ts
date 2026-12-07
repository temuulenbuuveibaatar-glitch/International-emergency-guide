// Medicine reference. Hand-written entries only: add new medicines here with real, checked information.
// Doses follow common product labels (US/UK) and national formularies; prescription medicines show typical prescribed ranges for reference only.
export interface Medication {
  id: string;
  name: string;
  genericName?: string;
  category: string;
  /** true = prescription-only medicine; false = sold over the counter in most countries */
  rx: boolean;
  description: string;
  dosageForm: string[];
  dosage: string;
  interactions?: string[];
  sideEffects: {
    common: string[];
    serious: string[];
  };
  contraindications: string[];
  notes?: string;
  warnings?: string[];
}

export const medications: Medication[] = [
  {
    id: "acetaminophen",
    name: "Acetaminophen",
    genericName: "Paracetamol",
    category: "analgesic",
    rx: false,
    description: "A pain reliever and fever reducer commonly used for mild to moderate pain and fever reduction.",
    dosageForm: ["tablet", "capsule", "liquid", "suppository"],
    dosage: "Adults: 500-1000mg every 4-6 hours, at least 4 hours apart. Maximum 4000mg in 24 hours; less if under 50 kg or with liver risk factors.",
    sideEffects: {
      common: ["Nausea", "Stomach upset"],
      serious: ["Liver damage with overdose", "Severe skin reactions"]
    },
    contraindications: ["Severe liver disease", "Known hypersensitivity"],
    warnings: ["Do not exceed recommended dose", "Avoid alcohol", "Many cold and flu products also contain paracetamol: count them toward the daily maximum"]
  },
  {
    id: "ibuprofen",
    name: "Ibuprofen",
    category: "nsaid",
    rx: false,
    description: "A nonsteroidal anti-inflammatory drug used for pain relief, fever reduction, and inflammation.",
    dosageForm: ["tablet", "capsule", "liquid", "gel"],
    dosage: "Adults: 200-400mg every 4-6 hours. Maximum 1200mg daily without prescription.",
    interactions: ["Warfarin", "ACE inhibitors", "Diuretics", "Aspirin"],
    sideEffects: {
      common: ["Stomach upset", "Heartburn", "Dizziness"],
      serious: ["GI bleeding", "Kidney problems", "Heart attack risk"]
    },
    contraindications: ["Active stomach ulcer or bleeding", "Severe heart failure", "Aspirin or NSAID allergy", "Pregnancy, unless a doctor advises (especially from 20 weeks)"],
    warnings: ["Take with food", "Monitor kidney function in elderly"]
  },
  {
    id: "aspirin",
    name: "Aspirin",
    genericName: "Acetylsalicylic acid",
    category: "nsaid",
    rx: false,
    description: "Used for pain relief, fever reduction, inflammation, and cardiovascular protection.",
    dosageForm: ["tablet", "chewable_tablet", "enteric_coated_tablet"],
    dosage: "Pain: 325-650mg every 4 hours, maximum 4000mg in 24 hours. Suspected heart attack: 150-325mg chewed, if advised. Daily low dose (75-81mg) only on a doctor's advice.",
    interactions: ["Warfarin", "Methotrexate", "ACE inhibitors"],
    sideEffects: {
      common: ["Stomach irritation", "Heartburn", "Nausea"],
      serious: ["GI bleeding", "Reye's syndrome in children", "Hemorrhagic stroke"]
    },
    contraindications: ["Children with viral infections", "Active bleeding", "Allergy to aspirin or other NSAIDs, including asthma made worse by them", "Pregnancy, at pain-relief doses (low dose only if a doctor advises)"],
    warnings: ["Avoid in children under 16", "Monitor for bleeding", "Take daily low-dose aspirin only on a doctor's advice"]
  },
  {
    id: "amoxicillin",
    name: "Amoxicillin",
    category: "antibiotic",
    rx: true,
    description: "A penicillin antibiotic used to treat various bacterial infections.",
    dosageForm: ["capsule", "tablet", "liquid", "chewable_tablet"],
    dosage: "Only as prescribed. Typical adult prescriptions: 250-500mg every 8 hours or 500-875mg every 12 hours.",
    interactions: ["Contraceptive pill: only if vomiting or severe diarrhoea stop it being absorbed", "Warfarin", "Methotrexate"],
    sideEffects: {
      common: ["Diarrhea", "Nausea", "Vomiting", "Rash"],
      serious: ["C. difficile colitis", "Severe allergic reactions", "Stevens-Johnson syndrome"]
    },
    contraindications: ["Penicillin allergy", "Mononucleosis"],
    warnings: ["Complete full course", "Take with or without food", "Do not use leftover antibiotics or someone else's"]
  },
  {
    id: "lisinopril",
    name: "Lisinopril",
    category: "antihypertensive",
    rx: true,
    description: "An ACE inhibitor used to treat high blood pressure and heart failure.",
    dosageForm: ["tablet"],
    dosage: "Only as prescribed. Typical adult range: start 5-10mg daily; maintenance 10-40mg daily.",
    interactions: ["Potassium supplements", "NSAIDs", "Diuretics"],
    sideEffects: {
      common: ["Dry cough", "Dizziness", "Headache", "Fatigue"],
      serious: ["Angioedema", "Hyperkalemia", "Kidney dysfunction"]
    },
    contraindications: ["Pregnancy", "Bilateral renal artery stenosis", "Angioedema history"],
    warnings: ["Monitor kidney function", "Check potassium levels", "Swelling of the face, lips or tongue is an emergency"]
  },
  // ---- Emergency medicines ----
  {
    id: "epinephrine",
    name: "Epinephrine auto-injector",
    genericName: "Adrenaline",
    category: "emergency",
    rx: true,
    description: "The first treatment for anaphylaxis, a severe allergic reaction. Given into the outer thigh, through clothing if needed.",
    dosageForm: ["auto_injector"],
    dosage: "0.3 mg for adults and children over 30 kg; 0.15 mg for children 15-30 kg. Inject into the outer thigh and call the emergency number. A second dose may be given after 5-15 minutes if there is no improvement.",
    sideEffects: {
      common: ["Fast or pounding heartbeat", "Shaking", "Anxiety", "Pale skin", "Headache"],
      serious: ["Irregular heartbeat", "Chest pain", "Injection into a finger or hand"]
    },
    contraindications: ["None in anaphylaxis: never hold it back when a severe allergic reaction is happening"],
    warnings: ["Always call the emergency number after using it", "Lie the person down with legs raised; sit them up if breathing is difficult", "Carry two auto-injectors and check the expiry date"]
  },
  {
    id: "naloxone",
    name: "Naloxone",
    category: "emergency",
    rx: true,
    description: "Reverses an opioid overdose for a short time. Nasal spray or injection.",
    dosageForm: ["nasal_spray", "injection"],
    dosage: "Nasal spray: one spray (4 mg) into one nostril. If there is no response after 2-3 minutes, give another dose in the other nostril with a new device. Repeat every 2-3 minutes until help arrives.",
    sideEffects: {
      common: ["Opioid withdrawal: aches, sweating, nausea, agitation", "Fast heartbeat"],
      serious: ["Sudden severe withdrawal", "Overdose returning when naloxone wears off"]
    },
    contraindications: ["Known allergy to naloxone"],
    warnings: ["Call the emergency number: naloxone wears off in 30-90 minutes and the overdose can return", "Put the person in the recovery position and stay with them", "Start CPR if they are not breathing normally"],
    notes: "Available without a prescription in several countries, including the US, Canada and Australia."
  },
  {
    id: "salbutamol",
    name: "Salbutamol inhaler",
    genericName: "Albuterol",
    category: "respiratory",
    rx: true,
    description: "A reliever inhaler that opens the airways within minutes during asthma symptoms or an asthma attack.",
    dosageForm: ["inhaler"],
    dosage: "Symptoms: 1-2 puffs (100 micrograms each) as needed. Asthma attack: sit upright and take 1 puff every 30-60 seconds, up to 10 puffs. Call the emergency number if not better, or sooner if very unwell.",
    interactions: ["Beta-blockers", "Diuretics"],
    sideEffects: {
      common: ["Shaking hands", "Fast heartbeat", "Headache", "Muscle cramps"],
      serious: ["Breathing getting worse right after use", "Low potassium with high doses", "Chest pain"]
    },
    contraindications: ["Known allergy to salbutamol"],
    warnings: ["A spacer makes each puff more effective", "Needing it more than usual means the asthma is not controlled", "Never use someone else's inhaler instead of calling for help in a severe attack"]
  },
  {
    id: "glucose",
    name: "Glucose tablets or gel",
    genericName: "Dextrose",
    category: "emergency",
    rx: false,
    description: "Fast sugar for low blood sugar (hypoglycaemia) in someone who is awake and able to swallow.",
    dosageForm: ["chewable_tablet", "gel"],
    dosage: "Give 15-20 g of glucose. Recheck after 15 minutes and repeat if still below 4 mmol/L (70 mg/dL) or still unwell. Then give a snack with longer-lasting carbohydrate.",
    sideEffects: {
      common: [],
      serious: []
    },
    contraindications: ["Unconscious or unable to swallow safely: call the emergency number instead"],
    warnings: ["Fruit juice or regular soft drinks work if no glucose is available", "Not improving after two doses: call the emergency number"]
  },
  {
    id: "nitroglycerin",
    name: "Nitroglycerin",
    genericName: "Glyceryl trinitrate (GTN)",
    category: "cardiovascular",
    rx: true,
    description: "Relieves angina chest pain. Placed or sprayed under the tongue by people who have it prescribed.",
    dosageForm: ["sublingual_tablet", "spray"],
    dosage: "0.4 mg under the tongue at the start of chest pain, sitting down. If the pain is not better 5 minutes after the first dose, call the emergency number. May repeat every 5 minutes, up to 3 doses.",
    interactions: ["Sildenafil", "Tadalafil", "Vardenafil", "Riociguat"],
    sideEffects: {
      common: ["Headache", "Flushing", "Dizziness"],
      serious: ["Fainting from low blood pressure", "Fast heartbeat"]
    },
    contraindications: ["Took sildenafil or vardenafil in the last 24 hours, or tadalafil in the last 48 hours", "Very low blood pressure", "Severe aortic stenosis"],
    warnings: ["Sit down before taking it", "Only for the person it was prescribed for"]
  },
  // ---- Allergy ----
  {
    id: "cetirizine",
    name: "Cetirizine",
    category: "antihistamine",
    rx: false,
    description: "A less-drowsy antihistamine for hay fever, hives and itching. It does not treat anaphylaxis.",
    dosageForm: ["tablet", "liquid"],
    dosage: "Adults and children 6 years and over: 10 mg once a day. Do not take more than 10 mg in 24 hours.",
    interactions: ["Alcohol", "Other sedating medicines"],
    sideEffects: {
      common: ["Drowsiness", "Dry mouth", "Headache", "Tiredness"],
      serious: ["Swelling of the face or throat", "Difficulty passing urine"]
    },
    contraindications: ["Allergy to cetirizine or hydroxyzine", "Severe kidney disease without a doctor's advice"],
    warnings: ["Antihistamines do not stop anaphylaxis: use adrenaline", "Can still cause drowsiness in some people"]
  },
  {
    id: "loratadine",
    name: "Loratadine",
    category: "antihistamine",
    rx: false,
    description: "A non-drowsy antihistamine for hay fever and itchy rashes.",
    dosageForm: ["tablet", "liquid"],
    dosage: "Adults and children 6 years and over: 10 mg once a day. Do not take more than 10 mg in 24 hours.",
    sideEffects: {
      common: ["Headache", "Tiredness", "Dry mouth"],
      serious: ["Fast or irregular heartbeat", "Severe allergic reaction"]
    },
    contraindications: ["Allergy to loratadine or desloratadine"],
    warnings: ["Ask a doctor first if you have liver or kidney disease", "Does not treat anaphylaxis"]
  },
  {
    id: "diphenhydramine",
    name: "Diphenhydramine",
    category: "antihistamine",
    rx: false,
    description: "An older antihistamine for allergy symptoms. It causes marked drowsiness.",
    dosageForm: ["tablet", "capsule", "liquid"],
    dosage: "Adults and children 12 years and over: 25-50 mg every 4-6 hours. Do not take more than 6 doses in 24 hours.",
    interactions: ["Alcohol", "Sleeping tablets", "Opioids", "Other antihistamines"],
    sideEffects: {
      common: ["Drowsiness", "Dry mouth", "Dizziness", "Constipation"],
      serious: ["Confusion, especially in older adults", "Difficulty passing urine", "Seizures in overdose"]
    },
    contraindications: ["Children under 6 unless a doctor advises it", "Narrow-angle glaucoma", "Trouble passing urine from an enlarged prostate"],
    warnings: ["Do not drive or operate machinery", "Does not treat anaphylaxis", "Avoid in older adults if possible"]
  },
  // ---- Stomach and gut ----
  {
    id: "ors",
    name: "Oral rehydration salts",
    genericName: "ORS",
    category: "gastro",
    rx: false,
    description: "Replaces water and salts lost through diarrhoea or vomiting. The WHO recommends it as the first treatment for dehydration from diarrhoea.",
    dosageForm: ["powder"],
    dosage: "Mix exactly as the packet says with clean drinking water. Adults: drink about 200-400 ml after each loose stool. Children: follow the packet or a doctor's advice. Sip slowly if vomiting.",
    sideEffects: {
      common: ["Vomiting if drunk too fast"],
      serious: []
    },
    contraindications: ["Unable to drink or keep any fluid down", "Signs of severe dehydration: seek urgent care"],
    warnings: ["Do not add sugar or make it stronger than directed", "Get medical help for blood in stool, high fever, or a baby or older adult who is not keeping fluids down"]
  },
  {
    id: "loperamide",
    name: "Loperamide",
    category: "gastro",
    rx: false,
    description: "Slows diarrhoea. It does not treat the cause.",
    dosageForm: ["capsule", "tablet"],
    dosage: "Adults: 4 mg first, then 2 mg after each loose stool. Do not take more than 8 mg in 24 hours unless a doctor tells you to. Stop after 2 days if not better.",
    interactions: ["Quinidine", "Ritonavir", "Other medicines that affect heart rhythm"],
    sideEffects: {
      common: ["Constipation", "Stomach cramps", "Dizziness"],
      serious: ["Irregular heartbeat or fainting at high doses", "Swollen, painful abdomen"]
    },
    contraindications: ["Blood in the stool or high fever", "Children under 12 unless a doctor advises it", "After antibiotics with severe diarrhoea"],
    warnings: ["Keep drinking fluids or ORS", "Never take more than the label says"]
  },
  {
    id: "omeprazole",
    name: "Omeprazole",
    category: "gastro",
    rx: false,
    description: "Reduces stomach acid. Used for frequent heartburn and acid reflux.",
    dosageForm: ["capsule", "tablet"],
    dosage: "Heartburn: 20 mg once a day before breakfast for 14 days. Do not use for more than 14 days, or more than one course every 4 months, without a doctor.",
    interactions: ["Clopidogrel", "Methotrexate", "Warfarin"],
    sideEffects: {
      common: ["Headache", "Diarrhoea", "Nausea", "Stomach pain"],
      serious: ["Severe watery diarrhoea", "Low magnesium with long-term use"]
    },
    contraindications: ["Allergy to omeprazole or similar medicines"],
    warnings: ["Chest pain with sweating or breathlessness is not heartburn: call the emergency number", "See a doctor for trouble swallowing, vomiting blood or black stools"]
  },
  // ---- Long-term prescription medicines ----
  {
    id: "metformin",
    name: "Metformin",
    category: "diabetes",
    rx: true,
    description: "The usual first medicine for type 2 diabetes. Lowers blood sugar without usually causing hypoglycaemia on its own.",
    dosageForm: ["tablet"],
    dosage: "Only as prescribed. Typical: start 500 mg once or twice a day with meals; usual maximum 2000 mg a day.",
    interactions: ["Alcohol", "Iodinated contrast dye", "Some diuretics"],
    sideEffects: {
      common: ["Nausea", "Diarrhoea", "Stomach upset", "Metallic taste"],
      serious: ["Lactic acidosis (rare): fast breathing, muscle pain, drowsiness", "Low vitamin B12 with long-term use"]
    },
    contraindications: ["Severe kidney disease", "Metabolic acidosis"],
    warnings: ["Take with food", "Tell the doctor before any scan with contrast dye or surgery", "Stop and seek advice if severely dehydrated"]
  },
  {
    id: "amlodipine",
    name: "Amlodipine",
    category: "antihypertensive",
    rx: true,
    description: "A calcium channel blocker for high blood pressure and angina.",
    dosageForm: ["tablet"],
    dosage: "Only as prescribed. Typical: 5 mg once a day; maximum 10 mg a day.",
    interactions: ["Simvastatin above 20 mg", "Clarithromycin", "Grapefruit juice"],
    sideEffects: {
      common: ["Ankle swelling", "Flushing", "Headache", "Dizziness"],
      serious: ["Fainting from low blood pressure", "Chest pain getting worse"]
    },
    contraindications: ["Cardiogenic shock", "Very low blood pressure", "Allergy to amlodipine"],
    warnings: ["Stand up slowly", "Do not stop suddenly without advice"]
  },
  {
    id: "atorvastatin",
    name: "Atorvastatin",
    category: "cholesterol",
    rx: true,
    description: "A statin that lowers cholesterol and the risk of heart attack and stroke.",
    dosageForm: ["tablet"],
    dosage: "Only as prescribed. Typical: 10-80 mg once a day.",
    interactions: ["Clarithromycin", "Ciclosporin", "Large amounts of grapefruit juice"],
    sideEffects: {
      common: ["Muscle aches", "Joint pain", "Diarrhoea", "Nausea"],
      serious: ["Severe muscle pain or weakness with dark urine", "Yellow skin or eyes"]
    },
    contraindications: ["Active liver disease", "Pregnancy", "Breastfeeding"],
    warnings: ["Report unexplained muscle pain to a doctor"]
  },
  {
    id: "prednisolone",
    name: "Prednisolone",
    category: "corticosteroid",
    rx: true,
    description: "A steroid that reduces inflammation, used for asthma attacks, severe allergies and many other conditions.",
    dosageForm: ["tablet", "liquid"],
    dosage: "Only as prescribed: the dose depends entirely on the condition.",
    interactions: ["NSAIDs", "Warfarin", "Diabetes medicines", "Live vaccines"],
    sideEffects: {
      common: ["Increased appetite", "Trouble sleeping", "Mood changes", "Higher blood sugar"],
      serious: ["Infections", "Black stools or vomiting blood", "Adrenal crisis if stopped suddenly"]
    },
    contraindications: ["Untreated serious infection"],
    warnings: ["Do not stop suddenly after more than 3 weeks of use", "Take in the morning with food", "Carry a steroid card if on long-term treatment"]
  },
  // ---- Added Dec 2026 ----
  {
    id: "naproxen",
    name: "Naproxen",
    category: "nsaid",
    rx: false,
    description: "A longer-acting anti-inflammatory painkiller for muscle and joint pain, period pain and headache.",
    dosageForm: ["tablet", "capsule"],
    dosage: "Over the counter (naproxen sodium): adults 220 mg every 8-12 hours; 440 mg may be taken for the first dose. Maximum 660 mg in 24 hours without a prescription.",
    interactions: ["Warfarin and other blood thinners", "Aspirin", "ACE inhibitors and diuretics", "Lithium", "SSRI antidepressants"],
    sideEffects: {
      common: ["Stomach upset", "Heartburn", "Drowsiness", "Dizziness"],
      serious: ["Stomach bleeding", "Kidney problems", "Higher risk of heart attack or stroke"]
    },
    contraindications: ["Aspirin or NSAID allergy", "Active stomach ulcer or bleeding", "Severe heart failure", "Pregnancy from 20 weeks, unless a doctor advises"],
    warnings: ["Take with food or milk", "Do not combine with ibuprofen or other NSAIDs", "Do not use for pain for more than 10 days without medical advice"]
  },
  {
    id: "fexofenadine",
    name: "Fexofenadine",
    category: "antihistamine",
    rx: false,
    description: "A non-drowsy antihistamine for hay fever and hives.",
    dosageForm: ["tablet"],
    dosage: "Adults and children 12 and over: 180 mg once a day, or 60 mg twice a day. Swallow with water.",
    interactions: ["Antacids with aluminium or magnesium: take 2 hours apart", "Fruit juice (grapefruit, orange, apple) lowers how much is absorbed"],
    sideEffects: {
      common: ["Headache", "Nausea", "Dizziness"],
      serious: ["Severe allergic reaction"]
    },
    contraindications: ["Known allergy to fexofenadine"],
    warnings: ["Take with water, not fruit juice", "For swelling of the lips or tongue or trouble breathing, call the emergency number"]
  },
  {
    id: "hydrocortisone-cream",
    name: "Hydrocortisone cream 1%",
    genericName: "Hydrocortisone",
    category: "dermatological",
    rx: false,
    description: "A mild steroid cream that calms itchy, inflamed skin from insect bites, eczema and contact rashes.",
    dosageForm: ["cream"],
    dosage: "Apply a thin layer to the affected skin 1-2 times a day. Do not use for more than 7 days without medical advice.",
    sideEffects: {
      common: ["Mild burning or stinging"],
      serious: ["Thinning of the skin with long use", "A skin infection getting worse"]
    },
    contraindications: ["Infected skin (cold sores, impetigo, fungal infections)", "Broken skin or open wounds", "Eyes", "Face or children under 10, unless a doctor advises"],
    warnings: ["Not for acne", "Stop and see a doctor if the rash spreads or gets worse"]
  },
  {
    id: "famotidine",
    name: "Famotidine",
    category: "gastro",
    rx: false,
    description: "Reduces stomach acid. Used for heartburn and indigestion.",
    dosageForm: ["tablet"],
    dosage: "Heartburn: adults 10-20 mg once or twice a day. Maximum 40 mg in 24 hours without a prescription. Do not use for more than 14 days without medical advice.",
    sideEffects: {
      common: ["Headache", "Constipation", "Diarrhoea", "Dizziness"],
      serious: ["Confusion in older adults or people with kidney disease", "Irregular heartbeat (rare)"]
    },
    contraindications: ["Allergy to famotidine or similar acid reducers"],
    warnings: ["See a doctor for trouble swallowing, vomiting blood, black stools or weight loss", "Lower doses are needed in kidney disease"]
  },
  {
    id: "ondansetron",
    name: "Ondansetron",
    category: "gastro",
    rx: true,
    description: "A prescription medicine that prevents and treats nausea and vomiting, for example after surgery or chemotherapy.",
    dosageForm: ["tablet", "orally_disintegrating_tablet", "injection"],
    dosage: "Adults: 4-8 mg, up to every 8 hours as prescribed. Dissolving tablets are placed on the tongue.",
    interactions: ["Apomorphine", "Other medicines that affect heart rhythm (QT interval)", "SSRIs and other serotonin medicines"],
    sideEffects: {
      common: ["Headache", "Constipation", "Tiredness"],
      serious: ["Irregular heartbeat", "Serotonin syndrome (agitation, fever, muscle twitching)", "Severe allergic reaction"]
    },
    contraindications: ["Taking apomorphine", "Congenital long QT syndrome"],
    warnings: ["Vomiting blood, severe stomach pain or signs of dehydration need a doctor"]
  },
  {
    id: "clopidogrel",
    name: "Clopidogrel",
    category: "anticoagulant",
    rx: true,
    description: "An antiplatelet medicine that stops blood clots forming after a heart attack, a stent or a stroke.",
    dosageForm: ["tablet"],
    dosage: "75 mg once a day. A single loading dose of 300-600 mg may be given in hospital.",
    interactions: ["Omeprazole and esomeprazole (make it work less well)", "Warfarin and other blood thinners", "NSAIDs", "SSRI antidepressants"],
    sideEffects: {
      common: ["Bruising", "Nosebleeds", "Diarrhoea"],
      serious: ["Severe bleeding", "Black or bloody stools", "A rare blood disorder (TTP): fever, purple spots, confusion"]
    },
    contraindications: ["Active bleeding, such as a bleeding ulcer or bleeding in the brain", "Severe liver disease"],
    warnings: ["Do not stop without talking to your heart doctor, especially after a stent", "Tell dentists and surgeons that you take it"]
  },
  {
    id: "warfarin",
    name: "Warfarin",
    category: "anticoagulant",
    rx: true,
    description: "A blood thinner that prevents clots in atrial fibrillation, deep vein thrombosis, pulmonary embolism and with mechanical heart valves.",
    dosageForm: ["tablet"],
    dosage: "The dose is individual and set by INR blood tests, often 2-10 mg once a day at the same time. Never change the dose yourself.",
    interactions: ["Aspirin and NSAIDs", "Many antibiotics", "Amiodarone", "St John's wort and other herbal products", "Big changes in vitamin K intake (leafy green vegetables)"],
    sideEffects: {
      common: ["Bruising", "Bleeding gums"],
      serious: ["Severe bleeding", "Blood in the urine or black stools", "Coughing or vomiting blood", "Sudden severe headache"]
    },
    contraindications: ["Active major bleeding", "Pregnancy, except under specialist care"],
    warnings: ["Regular INR blood tests are essential", "A head injury while taking warfarin needs urgent assessment, even if you feel fine", "Check with a pharmacist before starting any new medicine"]
  },
  {
    id: "losartan",
    name: "Losartan",
    category: "antihypertensive",
    rx: true,
    description: "Lowers blood pressure and protects the kidneys in diabetes. Often used when ACE inhibitors cause a cough.",
    dosageForm: ["tablet"],
    dosage: "Usually 50 mg once a day; range 25-100 mg.",
    interactions: ["Potassium supplements and salt substitutes", "NSAIDs", "Lithium", "Spironolactone"],
    sideEffects: {
      common: ["Dizziness", "Tiredness"],
      serious: ["High potassium", "Kidney problems", "Swelling of the face, lips or tongue (rare)"]
    },
    contraindications: ["Pregnancy", "Taking aliskiren if you have diabetes"],
    warnings: ["Stand up slowly", "Potassium and kidney blood tests are needed"]
  },
  {
    id: "levothyroxine",
    name: "Levothyroxine",
    category: "endocrine",
    rx: true,
    description: "Replaces thyroid hormone when the thyroid gland is underactive.",
    dosageForm: ["tablet", "liquid"],
    dosage: "The dose is individual and set by blood tests, typically 25-200 micrograms once a day. Take on an empty stomach, 30-60 minutes before breakfast.",
    interactions: ["Calcium and iron supplements: take 4 hours apart", "Antacids", "Proton pump inhibitors", "Warfarin (its effect can increase)"],
    sideEffects: {
      common: ["Palpitations if the dose is too high", "Sweating or feeling hot if the dose is too high", "Trouble sleeping"],
      serious: ["Chest pain or a fast irregular heartbeat", "Severe allergic reaction"]
    },
    contraindications: ["Untreated adrenal insufficiency", "Untreated overactive thyroid"],
    warnings: ["Take it the same way every day", "Never use it to lose weight"]
  },
  {
    id: "insulin-rapid",
    name: "Rapid-acting insulin",
    genericName: "Insulin aspart, lispro or glulisine",
    category: "diabetes",
    rx: true,
    description: "Mealtime insulin that brings blood sugar down within minutes, used in type 1 and some type 2 diabetes.",
    dosageForm: ["injection"],
    dosage: "The dose is set individually with the diabetes team and injected just before or at the start of a meal. Never share pens or needles.",
    interactions: ["Alcohol (raises the risk of low blood sugar)", "Beta blockers (can hide the warning signs of a hypo)", "Other diabetes medicines"],
    sideEffects: {
      common: ["Low blood sugar", "Redness or swelling at the injection site", "Weight gain"],
      serious: ["Severe low blood sugar: confusion, seizure, unconsciousness", "Low potassium"]
    },
    contraindications: ["During an episode of low blood sugar"],
    warnings: ["Always carry fast-acting sugar", "Treat a hypo with 15-20 g of fast-acting sugar and recheck after 15 minutes", "Someone unconscious with diabetes: call the emergency number and give nothing by mouth"]
  },
  {
    id: "azithromycin",
    name: "Azithromycin",
    category: "antibiotic",
    rx: true,
    description: "A macrolide antibiotic used for some chest, ear, throat, skin and sexually transmitted infections.",
    dosageForm: ["tablet", "capsule", "liquid"],
    dosage: "A common adult course: 500 mg once a day for 3 days, or 500 mg on day 1 then 250 mg on days 2-5. Other infections use other doses.",
    interactions: ["Antacids with aluminium or magnesium: take apart", "Medicines that affect heart rhythm (QT interval)", "Warfarin"],
    sideEffects: {
      common: ["Diarrhoea", "Nausea", "Stomach pain"],
      serious: ["Irregular heartbeat", "Severe or bloody diarrhoea", "Liver problems: yellow skin or eyes", "Severe skin reactions"]
    },
    contraindications: ["Allergy to macrolide antibiotics", "Liver problems after taking azithromycin before"],
    warnings: ["Finish the course as prescribed", "Antibiotics do not work against colds or flu"]
  },
  {
    id: "doxycycline",
    name: "Doxycycline",
    category: "antibiotic",
    rx: true,
    description: "A tetracycline antibiotic for chest infections, acne, Lyme disease and some travel-related infections.",
    dosageForm: ["capsule", "tablet"],
    dosage: "Adults: often 200 mg on day 1, then 100 mg a day; some infections need 100 mg twice a day. Swallow with a full glass of water while sitting or standing.",
    interactions: ["Antacids, calcium, iron and zinc: take 2-3 hours apart", "Large amounts of milk", "Warfarin", "Isotretinoin"],
    sideEffects: {
      common: ["Nausea", "Sunburn more easily", "Stomach upset"],
      serious: ["Painful swallowing from a sore in the food pipe", "Severe headache with blurred vision", "Severe or bloody diarrhoea"]
    },
    contraindications: ["Pregnancy", "Children under 12 (under 8 in the US), except for certain serious infections", "Allergy to tetracycline antibiotics"],
    warnings: ["Stay upright for 30 minutes after each dose", "Use sun protection"]
  },
  {
    id: "montelukast",
    name: "Montelukast",
    category: "respiratory",
    rx: true,
    description: "A daily tablet that helps prevent asthma symptoms and eases hay fever.",
    dosageForm: ["tablet", "chewable_tablet"],
    dosage: "Adults and teenagers 15 and over: 10 mg once a day in the evening. Children take lower doses.",
    sideEffects: {
      common: ["Headache", "Stomach pain", "Upper respiratory infection"],
      serious: ["Mood or behaviour changes: agitation, bad dreams, depression, thoughts of suicide", "Severe allergic reaction"]
    },
    contraindications: ["Known allergy to montelukast"],
    warnings: ["It does not treat a sudden asthma attack: use the reliever inhaler", "Tell a doctor at once about any change in mood or behaviour"]
  },
  {
    id: "beclometasone",
    name: "Beclometasone inhaler",
    genericName: "Beclometasone dipropionate",
    category: "respiratory",
    rx: true,
    description: "A steroid preventer inhaler taken every day to keep the airways calm in asthma.",
    dosageForm: ["inhaler"],
    dosage: "Usually 1-2 puffs twice a day; the dose depends on the product and how severe the asthma is.",
    sideEffects: {
      common: ["Hoarse voice", "Sore throat", "Thrush in the mouth"],
      serious: ["Sudden wheeze straight after using it", "Effects on the adrenal glands with long-term high doses"]
    },
    contraindications: ["Known allergy to beclometasone"],
    warnings: ["Rinse your mouth after each use", "It does not relieve an attack: use the reliever inhaler", "Keep using it even when you feel well"]
  },
  {
    id: "sertraline",
    name: "Sertraline",
    category: "psychiatric",
    rx: true,
    description: "An SSRI antidepressant for depression, anxiety, panic disorder, OCD and PTSD.",
    dosageForm: ["tablet"],
    dosage: "Adults: usually 25-50 mg once a day to start, adjusted by the doctor up to 200 mg.",
    interactions: ["MAO inhibitors: never together, and at least 14 days apart", "Other serotonin medicines: tramadol, triptans, St John's wort", "Blood thinners and NSAIDs (more bleeding)", "Linezolid"],
    sideEffects: {
      common: ["Nausea", "Diarrhoea", "Trouble sleeping", "Sweating", "Sexual problems"],
      serious: ["Thoughts of self-harm, especially under 25 and in the first weeks", "Serotonin syndrome: agitation, fever, muscle twitching", "Unusual bleeding", "Low sodium in older adults: confusion, headache"]
    },
    contraindications: ["Taking an MAO inhibitor now or in the last 14 days", "Taking pimozide"],
    warnings: ["It can take 2-6 weeks to work", "Do not stop suddenly: reduce slowly with your doctor", "If you have thoughts of harming yourself, get help at once"]
  },
  {
    id: "activated-charcoal",
    name: "Activated charcoal",
    category: "emergency",
    rx: false,
    description: "Binds some swallowed poisons in the gut so less is absorbed. Only useful for certain poisons and only soon after they were swallowed.",
    dosageForm: ["powder", "liquid"],
    dosage: "Only on advice from a poison centre or doctor. Adults usually 50 g as a single dose, best within 1 hour of swallowing the poison.",
    sideEffects: {
      common: ["Black stools", "Vomiting", "Constipation"],
      serious: ["Breathing it into the lungs if the person vomits or is drowsy", "Bowel blockage"]
    },
    contraindications: ["A drowsy or unconscious person who cannot protect their airway", "Corrosives (acids, alkalis)", "Petrol, kerosene and other hydrocarbons", "Alcohol, iron or lithium poisoning: it does not bind them"],
    warnings: ["Call the poison centre or emergency number first", "Do not make the person vomit"]
  }
];
