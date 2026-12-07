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
    dosage: "Adults: 500-1000mg every 4-6 hours. Maximum 4000mg daily.",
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
    contraindications: ["Active GI bleeding", "Severe heart failure", "Aspirin allergy"],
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
    dosage: "Pain: 325-650mg every 4 hours. Cardioprotection: 81mg daily.",
    interactions: ["Warfarin", "Methotrexate", "ACE inhibitors"],
    sideEffects: {
      common: ["Stomach irritation", "Heartburn", "Nausea"],
      serious: ["GI bleeding", "Reye's syndrome in children", "Hemorrhagic stroke"]
    },
    contraindications: ["Children with viral infections", "Active bleeding", "Severe asthma"],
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
    interactions: ["Oral contraceptives", "Warfarin", "Methotrexate"],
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
    description: "A non-drowsy antihistamine for hay fever, hives and itching. It does not treat anaphylaxis.",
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
  }
];
