import type { CSSProperties } from "react";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useTx } from "@/lib/tx";
import { AlertTriangle, ChevronDown, ExternalLink, Phone, Printer, Search, ShieldAlert, Stethoscope } from "lucide-react";
import { useReactToPrint } from "react-to-print";
import { useCountry } from "@/data/emergencyNumbers";

// Clinician reference only. Every entry is written for trained health professionals,
// not for self-treatment by the public.
interface TreatmentGuideline {
  id: string;
  condition: string;
  category: string;
  overview: string;
  severity?: "mild" | "moderate" | "severe";
  /** Prescription, injectable or high-risk drugs: shown with an extra "clinician only" flag */
  clinicianOnly?: boolean;
  symptoms: string[];
  treatment: {
    firstLine: string;
    alternatives?: string;
    nonPharmacological?: string;
    followUp?: string;
  };
  medications?: {
    name: string;
    class: string;
    dosing: string;
    interactions?: string[];
  }[];
  warnings?: string[];
  referral?: string;
  resources?: {
    title: string;
    url: string;
  }[];
}

// Treatment guidelines data
const treatmentGuidelines: TreatmentGuideline[] = [
  {
    id: "hypertension",
    condition: "Hypertension (High Blood Pressure)",
    category: "cardiovascular",
    severity: "moderate",
    overview: "A chronic condition in which the blood pressure in the arteries is elevated. Diagnostic thresholds differ by guideline: ESC/ESH and WHO use ≥140/90 mmHg; ACC/AHA (2017, kept in the 2025 guideline) uses ≥130/80 mmHg.",
    symptoms: [
      "Often asymptomatic",
      "Headaches (particularly in the morning)",
      "Dizziness",
      "Chest pain, visual disturbance, severe headache or confusion with very high BP: possible hypertensive emergency, needs urgent assessment"
    ],
    treatment: {
      firstLine: "Lifestyle modifications (weight reduction, DASH diet, sodium restriction, physical activity). Drugs: ACE inhibitor or ARB, calcium channel blocker, thiazide or thiazide-like diuretic. Most patients with BP ≥140/90 start on a two-drug combination, preferably as a single pill (ACE inhibitor or ARB plus a calcium channel blocker or diuretic). Single-drug start for low-risk grade 1, age ≥85 or frailty. Never combine an ACE inhibitor with an ARB.",
      alternatives: "Beta-blockers, alpha-blockers, combined alpha/beta-blockers, central agonists, or direct vasodilators.",
      nonPharmacological: "Regular exercise, reduce salt intake, maintain healthy weight, limit alcohol, quit smoking, stress management.",
      followUp: "Regular BP monitoring. Follow-up every 3-6 months for controlled hypertension, more frequently for uncontrolled."
    },
    medications: [
      {
        name: "Lisinopril",
        class: "ACE Inhibitor",
        dosing: "Initial: 10mg once daily. Maintenance: 20-40mg once daily.",
        interactions: [
          "NSAIDs may reduce antihypertensive effects",
          "Potassium supplements or potassium-sparing diuretics increase risk of hyperkalemia",
          "Lithium levels may be increased by ACE inhibitors"
        ]
      },
      {
        name: "Amlodipine",
        class: "Calcium Channel Blocker",
        dosing: "Initial: 5mg once daily. Maximum: 10mg once daily.",
        interactions: [
          "CYP3A4 inhibitors may increase amlodipine levels",
          "May enhance hypotensive effect of other antihypertensives",
          "Grapefruit juice may increase blood levels"
        ]
      }
    ],
    warnings: [
      "Sudden drop in BP can lead to dizziness and falls, especially in elderly",
      "Some medications may affect kidney function",
      "ACE inhibitors and ARBs are contraindicated in pregnancy"
    ],
    referral: "Refer to specialist for resistant hypertension or suspected secondary causes. Hypertensive emergency (very high BP with chest pain, breathlessness, neurological deficit or visual loss) needs immediate emergency department care.",
    resources: [
      {
        title: "American Heart Association - High Blood Pressure",
        url: "https://www.heart.org/en/health-topics/high-blood-pressure"
      },
      {
        title: "DASH Eating Plan",
        url: "https://www.nhlbi.nih.gov/education/dash-eating-plan"
      }
    ]
  },
  {
    id: "type2diabetes",
    condition: "Type 2 Diabetes Mellitus",
    category: "endocrine",
    overview: "A metabolic disorder characterized by high blood glucose due to insulin resistance and relative insulin deficiency.",
    symptoms: [
      "Increased thirst and urination",
      "Increased hunger",
      "Fatigue",
      "Blurred vision",
      "Slow-healing sores",
      "Frequent infections"
    ],
    treatment: {
      firstLine: "Metformin is usually first-line. With cardiovascular disease, heart failure or chronic kidney disease, use an SGLT2 inhibitor and/or GLP-1 receptor agonist with proven benefit regardless of HbA1c. Individualised HbA1c target, < 7.0% (53 mmol/mol) for most adults.",
      alternatives: "SGLT2 inhibitors, GLP-1 receptor agonists, DPP-4 inhibitors, sulfonylureas, thiazolidinediones, or insulin therapy based on patient factors.",
      nonPharmacological: "Healthy diet, regular physical activity, weight management, smoking cessation, regular foot care.",
      followUp: "HbA1c testing every 3-6 months. Annual comprehensive foot exam, eye exam, and kidney function assessment."
    },
    warnings: [
      "Monitor for hypoglycemia, especially with insulin or sulfonylureas",
      "Metformin does not need stopping for contrast if eGFR ≥30 and no acute kidney injury; withhold it for 48 hours if eGFR <30, acute kidney injury or intra-arterial contrast, then recheck kidney function"
    ],
    referral: "Refer to endocrinologist for difficult-to-control diabetes, insulin management challenges, or significant complications."
  },
  {
    id: "asthma",
    condition: "Asthma",
    category: "respiratory",
    overview: "A chronic condition affecting the airways, characterized by variable airflow obstruction, bronchial hyperresponsiveness, and airway inflammation.",
    symptoms: [
      "Wheezing",
      "Shortness of breath",
      "Chest tightness",
      "Coughing (especially at night)"
    ],
    treatment: {
      firstLine: "Every adult and adolescent with asthma needs ICS-containing treatment; SABA-only treatment is no longer recommended. Preferred: as-needed low-dose ICS-formoterol as reliever (mild asthma), or as maintenance and reliever therapy (moderate to severe). If a SABA is the reliever, always pair it with regular ICS.",
      alternatives: "Long-acting beta agonists (LABA) in combination with ICS, leukotriene modifiers, long-acting muscarinic antagonists, or biologics for severe asthma.",
      nonPharmacological: "Identify and avoid triggers, proper inhaler technique, allergen avoidance, influenza vaccination.",
      followUp: "Regular assessment of symptom control and lung function. Adjust treatment step-up or step-down as needed."
    },
    warnings: [
      "Overuse of SABAs indicates poor control and increased risk",
      "Consider corticosteroid side effects with high-dose or long-term use"
    ],
    referral: "Refer to pulmonologist for difficult-to-control asthma, unclear diagnosis, or consideration of biologics therapy."
  },
  {
    id: "pneumonia",
    condition: "Pneumonia",
    category: "respiratory",
    severity: "severe",
    overview: "An inflammatory condition of the lung affecting primarily the small air sacs (alveoli), typically caused by infection.",
    symptoms: [
      "Fever, chills, rigors",
      "Cough with or without sputum production",
      "Chest pain",
      "Shortness of breath",
      "Fatigue",
      "Confusion (especially in elderly)"
    ],
    treatment: {
      firstLine: "Community-acquired pneumonia, outpatients without comorbidities: amoxicillin (or doxycycline). With comorbidities: amoxicillin-clavulanate or a cephalosporin plus a macrolide or doxycycline, or a respiratory fluoroquinolone. Hospitalized: beta-lactam plus macrolide, or a respiratory fluoroquinolone.",
      alternatives: "Based on culture results and antibiotic sensitivity. Consider respiratory fluoroquinolones, cephalosporins, or carbapenems depending on severity and risk factors.",
      nonPharmacological: "Adequate hydration, rest, fever control. Give oxygen to keep SpO2 94-98% (88-92% if at risk of hypercapnic respiratory failure, e.g. COPD).",
      followUp: "Clinical reassessment within 48-72 hours. Consider follow-up chest X-ray in 6-12 weeks for select patients."
    },
    medications: [
      {
        name: "Amoxicillin",
        class: "Penicillin Antibiotic",
        dosing: "Adults: 500 mg three times daily for 5 days in low-severity pneumonia (NICE); 1 g three times daily in the ATS/IDSA outpatient regimen or moderate to high severity.",
        interactions: [
          "Probenecid increases amoxicillin levels",
          "Does not reduce the effect of hormonal contraception (only vomiting or severe diarrhoea can stop the pill being absorbed)",
          "Allopurinol increases risk of skin rash"
        ]
      },
      {
        name: "Azithromycin",
        class: "Macrolide Antibiotic",
        dosing: "500 mg on day 1, then 250 mg daily for 4 days",
        interactions: [
          "QT interval prolongation with other QT-prolonging medications",
          "Antacids containing aluminum or magnesium may decrease absorption",
          "Unlike clarithromycin and erythromycin, azithromycin has no significant statin (myopathy) interaction"
        ]
      }
    ],
    warnings: [
      "Watch for signs of respiratory failure requiring ventilatory support",
      "Consider hospitalization for elderly, those with comorbidities, or severe presentation",
      "Altered mental status, respiratory rate >30/min, or hypotension are signs of severe disease"
    ],
    referral: "Hospital admission for severe pneumonia, hypoxemia, inability to maintain oral intake, or significant comorbidities.",
    resources: [
      {
        title: "American Lung Association - Pneumonia Treatment and Recovery",
        url: "https://www.lung.org/lung-health-diseases/lung-disease-lookup/pneumonia/treatment-and-recovery"
      }
    ]
  },
  {
    id: "bronchitis",
    condition: "Acute Bronchitis",
    category: "respiratory",
    overview: "An inflammation of the large airways (bronchi) in the lungs, usually due to viral infection.",
    symptoms: [
      "Cough (may produce mucus)",
      "Fatigue",
      "Shortness of breath",
      "Mild fever and chills",
      "Chest discomfort"
    ],
    treatment: {
      firstLine: "Typically symptomatic treatment as most cases are viral. Antibiotic therapy usually not recommended unless bacterial infection is strongly suspected.",
      alternatives: "Bronchodilators may be useful for patients with wheezing or underlying lung disease.",
      nonPharmacological: "Rest, adequate hydration, humidifier use, avoiding irritants like smoke.",
      followUp: "Follow-up if symptoms worsen or persist beyond 3 weeks."
    },
    warnings: [
      "Consider alternative diagnoses if symptoms persist beyond 3 weeks",
      "Antibiotics are generally not recommended for uncomplicated acute bronchitis"
    ],
    referral: "Consider referral for patients with severe symptoms, underlying COPD or other significant respiratory conditions."
  },
  {
    id: "uti",
    condition: "Urinary Tract Infection",
    category: "urological",
    overview: "An infection affecting any part of the urinary system, most commonly the bladder and urethra.",
    symptoms: [
      "Burning sensation during urination",
      "Increased frequency of urination",
      "Urgency to urinate",
      "Cloudy, strong-smelling urine",
      "Pelvic pain (in women)",
      "Rectal pain (in men)"
    ],
    treatment: {
      firstLine: "For uncomplicated cystitis: Nitrofurantoin, Trimethoprim-sulfamethoxazole, or Fosfomycin as first-line options based on local resistance patterns.",
      alternatives: "Pivmecillinam or oral beta-lactams as alternatives. Avoid fluoroquinolones for uncomplicated cystitis because of serious side effects; use them only when nothing else is suitable. For complicated UTIs: antibiotics guided by culture.",
      nonPharmacological: "Increased fluid intake, urinate frequently, void after sexual intercourse, proper hygiene.",
      followUp: "Symptoms should improve within 48 hours. Consider follow-up urine culture for complicated or recurrent UTIs."
    },
    warnings: [
      "Pyelonephritis requires more aggressive treatment",
      "Consider structural or functional abnormalities in recurrent UTIs",
      "Fever, flank pain, or systemic symptoms suggest upper tract involvement"
    ],
    referral: "Refer for complicated UTIs, pyelonephritis, recurrent infections, or suspected structural abnormalities."
  },
  {
    id: "gerd",
    condition: "Gastroesophageal Reflux Disease (GERD)",
    category: "gastrointestinal",
    overview: "A digestive disorder that affects the lower esophageal sphincter, causing stomach acid to regularly flow back into the esophagus.",
    symptoms: [
      "Heartburn (burning sensation in chest)",
      "Regurgitation of food or sour liquid",
      "Difficulty swallowing",
      "Sensation of a lump in the throat",
      "Chronic cough or laryngitis",
      "Disrupted sleep"
    ],
    treatment: {
      firstLine: "Proton pump inhibitors (PPIs) for 4-8 weeks, then lowest effective dose. H2 blockers for mild symptoms.",
      alternatives: "For refractory cases with objective evidence of GERD: anti-reflux surgery (fundoplication) or magnetic sphincter augmentation; baclofen only with proven GERD. Prokinetics are not recommended unless gastroparesis is documented.",
      nonPharmacological: "Elevation of head of bed, avoid eating 2-3 hours before lying down, weight loss if overweight, avoid trigger foods/drinks.",
      followUp: "Endoscopy for red flags or persistent symptoms. Consider pH monitoring or manometry in refractory cases."
    },
    warnings: [
      "Long-term PPI use associated with potential risks including osteoporosis, infections, vitamin deficiencies",
      "Chest pain should be evaluated to rule out cardiac causes",
      "Alarm symptoms (dysphagia, weight loss, anemia, GI bleeding) require urgent evaluation"
    ],
    referral: "Refer to gastroenterologist for refractory symptoms, complications, or consideration for anti-reflux surgery."
  },
  {
    id: "migraine",
    condition: "Migraine",
    category: "neurological",
    severity: "moderate",
    overview: "A primary headache disorder characterized by recurrent headaches that are moderate to severe, often affecting one side of the head and associated with other symptoms.",
    symptoms: [
      "Pulsating, throbbing headache, typically one-sided",
      "Nausea and/or vomiting",
      "Sensitivity to light (photophobia)",
      "Sensitivity to sound (phonophobia)",
      "Visual disturbances or aura in some cases",
      "Sensory changes or speech difficulties"
    ],
    treatment: {
      firstLine: "Acute: NSAIDs, paracetamol, triptans (with an antiemetic if needed), or combination analgesics; gepants if triptans fail or are unsuitable. Preventive: propranolol, topiramate, amitriptyline or CGRP-targeting therapies. Avoid valproate and topiramate in anyone who could become pregnant unless a pregnancy prevention programme is in place.",
      alternatives: "Ergotamines, neuromodulation devices, onabotulinumtoxinA (chronic migraine only, 15 or more headache days a month), lasmiditan or gepants for acute treatment.",
      nonPharmacological: "Identify and avoid triggers, maintain regular sleep patterns, stress management, regular meals, adequate hydration.",
      followUp: "Regular review of headache diary, medication effectiveness, and side effects. Adjust preventive therapy as needed."
    },
    medications: [
      {
        name: "Sumatriptan",
        class: "Triptan",
        dosing: "25-100mg oral (onset 30-60 min), 20mg nasal spray, or 6mg subcutaneous (onset 10 min).",
        interactions: [
          "Contraindicated with MAO inhibitors",
          "Increased risk of serotonin syndrome when used with SSRIs/SNRIs",
          "Avoid use within 24 hours of ergotamine derivatives"
        ]
      },
      {
        name: "Propranolol",
        class: "Beta-blocker",
        dosing: "Prophylactic: 40-160mg daily in divided doses.",
        interactions: [
          "Masks symptoms of hypoglycemia in diabetic patients",
          "Potentiates effects of antihypertensives",
          "Contraindicated in asthma or significant bradycardia"
        ]
      }
    ],
    warnings: [
      "Triptans and ergotamines are contraindicated in patients with coronary artery disease, stroke, or peripheral vascular disease",
      "Medication overuse can lead to rebound headaches",
      "Migraines with aura are associated with increased stroke risk, especially in women who smoke or use estrogen-containing contraceptives"
    ],
    referral: "Refer to neurologist for atypical features, treatment-resistant cases, or status migrainosus.",
    resources: [
      {
        title: "American Migraine Foundation",
        url: "https://americanmigrainefoundation.org/"
      }
    ]
  },
  {
    id: "depression",
    condition: "Major Depressive Disorder",
    category: "psychiatric",
    overview: "A mental health disorder characterized by persistently low mood, loss of interest in activities, and impairment in daily life.",
    symptoms: [
      "Persistent sad, anxious, or 'empty' mood",
      "Loss of interest or pleasure in activities",
      "Fatigue and decreased energy",
      "Insomnia or hypersomnia",
      "Changes in appetite or weight",
      "Feelings of guilt, worthlessness, or helplessness",
      "Difficulty concentrating or making decisions",
      "Suicidal thoughts or attempts"
    ],
    treatment: {
      firstLine: "Less severe depression: psychological therapy first (guided self-help, group CBT or behavioural activation); antidepressants are not routinely offered unless the person prefers them. More severe depression: individual CBT combined with an antidepressant, usually an SSRI (e.g. sertraline, escitalopram).",
      alternatives: "SNRIs, atypical antidepressants, tricyclic antidepressants, MAOIs. For treatment-resistant cases: augmentation with atypical antipsychotics, ketamine, ECT.",
      nonPharmacological: "Regular physical activity, proper sleep hygiene, psychotherapy (CBT, interpersonal therapy), social support, light therapy for seasonal patterns.",
      followUp: "Regular assessment of symptoms, side effects, and suicide risk. Follow up every 1-2 weeks initially, then every 2-4 weeks during first 3 months."
    },
    medications: [
      {
        name: "Escitalopram",
        class: "SSRI (Selective Serotonin Reuptake Inhibitor)",
        dosing: "Initial: 10mg once daily. Therapeutic range: 10-20mg daily. Over 65 or with liver impairment: start 5mg, maximum 10mg daily (QT risk).",
        interactions: [
          "Increased risk of serotonin syndrome with other serotonergic drugs",
          "Potential for QT prolongation at higher doses",
          "Increased bleeding risk with NSAIDs or anticoagulants"
        ]
      }
    ],
    warnings: [
      "Antidepressants carry a warning of increased suicidal thoughts and behavior in children, adolescents and young adults under 25",
      "Abrupt discontinuation may lead to withdrawal symptoms",
      "Regularly assess for suicidal ideation, especially early in treatment or after dose changes"
    ],
    referral: "Refer to psychiatrist for treatment-resistant cases, severe symptoms, psychotic features, bipolar disorder suspicion, or significant comorbidities."
  },
  {
    id: "anaphylaxis",
    clinicianOnly: true,
    condition: "Anaphylaxis",
    category: "emergency",
    severity: "severe",
    overview: "A severe, potentially life-threatening allergic reaction with rapid onset affecting multiple body systems. Requires immediate treatment.",
    symptoms: [
      "Skin reactions (hives, flushing, swelling)",
      "Respiratory compromise (shortness of breath, wheezing, stridor)",
      "Hypotension or shock",
      "Gastrointestinal symptoms (cramping, vomiting, diarrhea)",
      "Dizziness or syncope",
      "Feeling of impending doom"
    ],
    treatment: {
      firstLine: "IMMEDIATE: Epinephrine 0.3-0.5 mg IM (adult) or 0.15 mg IM (child <30kg) in anterolateral thigh. Repeat every 5-15 minutes if needed. Position: lie flat with legs raised if hypotensive or faint; sit up if breathing is difficult; do not stand or walk. Secure airway and give oxygen.",
      alternatives: "After epinephrine: IV fluid bolus for shock; repeat IM epinephrine every 5 minutes and get expert help for an IV epinephrine infusion if there is no response after 2 doses. Oral non-sedating antihistamine for skin symptoms once stable. Corticosteroids are no longer routinely advised. Bronchodilators for persistent bronchospasm.",
      nonPharmacological: "Remove trigger if possible. Lie flat with legs raised if faint; sit up if breathing is difficult; never stand or walk. Maintain airway. Monitor vital signs.",
      followUp: "Observe in hospital according to local protocol, longer after severe reactions or when more than one dose of epinephrine was needed. Prescribe epinephrine auto-injector and provide education on use. Allergy specialist referral."
    },
    medications: [
      {
        name: "Epinephrine",
        class: "Adrenergic agonist",
        dosing: "0.3-0.5 mg (0.3-0.5 mL of 1:1000 solution) IM in anterolateral thigh for adults; 0.15 mg for children <30kg or 0.01 mg/kg.",
        interactions: [
          "Beta-blockers may diminish response to epinephrine",
          "Increased cardiac risk with tricyclic antidepressants"
        ]
      }
    ],
    warnings: [
      "Delay in epinephrine administration is associated with increased mortality",
      "Antihistamines and corticosteroids are adjunctive therapies and DO NOT replace epinephrine",
      "Biphasic reactions can occur hours after the initial reaction has resolved"
    ],
    referral: "Emergency department for all cases. Referral to allergist/immunologist for follow-up and prevention strategies."
  },
  {
    id: "rheumatoid-arthritis",
    clinicianOnly: true,
    condition: "Rheumatoid Arthritis",
    category: "rheumatological",
    overview: "A chronic inflammatory autoimmune disorder affecting joints and sometimes other body systems. Characterized by joint pain, swelling, and progressive disability if untreated.",
    symptoms: [
      "Joint pain, swelling, and morning stiffness (typically >30 minutes)",
      "Symmetrical involvement of small joints of hands and feet",
      "Fatigue",
      "Low-grade fever",
      "Rheumatoid nodules",
      "Extra-articular manifestations (eyes, lungs, heart)"
    ],
    treatment: {
      firstLine: "Disease-modifying antirheumatic drugs (DMARDs): Methotrexate is typically first-line. NSAIDs or short-term low-dose corticosteroids for symptom control during DMARD initiation.",
      alternatives: "Biologic DMARDs (TNF inhibitors, IL-6 inhibitors, T-cell co-stimulation modulators), JAK inhibitors, combination DMARD therapy.",
      nonPharmacological: "Physical and occupational therapy, joint protection techniques, regular exercise, maintaining healthy weight, smoking cessation.",
      followUp: "Monitor disease activity every 1-3 months until remission/low disease activity achieved, then every 3-6 months. Regular lab tests to monitor DMARD side effects."
    },
    medications: [
      {
        name: "Methotrexate",
        class: "Conventional synthetic DMARD",
        dosing: "Start 7.5-15mg once weekly, increase by 2.5-5mg every 2-4 weeks to target 15-25mg weekly based on response and tolerance.",
        interactions: [
          "Trimethoprim or co-trimoxazole: risk of fatal bone-marrow suppression, avoid",
          "NSAIDs may increase methotrexate levels and toxicity",
          "Avoid live vaccines during treatment",
          "Limit alcohol: increases risk of hepatotoxicity",
          "Always co-prescribe folic acid (at least 5 mg a week)"
        ]
      },
      {
        name: "Adalimumab",
        class: "Biologic DMARD (TNF inhibitor)",
        dosing: "40mg subcutaneous injection every 2 weeks.",
        interactions: [
          "Increased risk of serious infections",
          "Avoid live vaccines during treatment",
          "Monitor for demyelinating disorders or heart failure"
        ]
      }
    ],
    warnings: [
      "Increased risk of infections with immunosuppressive therapy",
      "Regularly monitor liver function, blood counts with methotrexate",
      "Screen for latent tuberculosis before starting biologic therapy"
    ],
    referral: "Early referral to rheumatologist for diagnosis and treatment initiation. Multidisciplinary care including physiotherapy, occupational therapy."
  },
  {
    id: "acne-vulgaris",
    clinicianOnly: true,
    condition: "Acne Vulgaris",
    category: "dermatological",
    overview: "A common inflammatory skin condition affecting the pilosebaceous units, characterized by comedones, papules, pustules, and sometimes nodules.",
    symptoms: [
      "Comedones (blackheads and whiteheads)",
      "Inflammatory papules and pustules",
      "Nodules and cysts in severe cases",
      "Scarring and post-inflammatory hyperpigmentation",
      "Psychological distress"
    ],
    treatment: {
      firstLine: "Mild: Topical retinoids and/or benzoyl peroxide. Moderate: Add topical or oral antibiotics. Severe: Consider oral isotretinoin.",
      alternatives: "Topical dapsone, azelaic acid, salicylic acid. For females: Combined oral contraceptives, spironolactone for hormonal acne.",
      nonPharmacological: "Gentle skin cleansing, non-comedogenic moisturizers and cosmetics, avoiding picking or squeezing lesions.",
      followUp: "Review response at 12 weeks. Keep oral antibiotics to the shortest course: review at 3-4 months and usually stop by 6 months, always with a topical retinoid or benzoyl peroxide."
    },
    medications: [
      {
        name: "Tretinoin",
        class: "Topical retinoid",
        dosing: "Apply thin layer to affected areas once daily in the evening, starting with lower strength (0.025%) and increasing as tolerated.",
        interactions: [
          "Do not apply at the same time as benzoyl peroxide (it breaks down conventional tretinoin); apply at different times of day, or use adapalene or a stable fixed combination",
          "Increased photosensitivity; use sunscreen during daytime",
          "Avoid use with other potentially irritating products"
        ]
      },
      {
        name: "Isotretinoin",
        class: "Oral retinoid",
        dosing: "For severe, recalcitrant acne: 0.5-1 mg/kg/day divided into two doses for 15-20 weeks (cumulative dose 120-150 mg/kg).",
        interactions: [
          "Absolutely contraindicated in pregnancy (Category X)",
          "Avoid vitamin A supplements due to additive toxicity",
          "Tetracycline antibiotics increase risk of pseudotumor cerebri"
        ]
      }
    ],
    warnings: [
      "Isotretinoin is teratogenic; pregnancy must be avoided during treatment and for 1 month after",
      "Monitor liver function, lipids, and screen for depression while on isotretinoin",
      "Topical retinoids may cause initial skin irritation; start with lower concentrations"
    ],
    referral: "Refer to dermatologist for severe, scarring, or treatment-resistant acne, or when considering isotretinoin."
  },
  {
    id: "meningitis",
    clinicianOnly: true,
    condition: "Bacterial Meningitis",
    category: "infectious",
    severity: "severe",
    overview: "A serious infection of the meninges (membranes covering brain and spinal cord) caused by bacterial pathogens. A medical emergency requiring rapid diagnosis and treatment.",
    symptoms: [
      "Fever and headache",
      "Neck stiffness (meningismus)",
      "Altered mental status/confusion",
      "Photophobia",
      "Nausea/vomiting",
      "Petechial or purpuric rash (especially in meningococcal meningitis)",
      "Seizures",
      "Focal neurological deficits"
    ],
    treatment: {
      firstLine: "IMMEDIATE empiric antibiotics after obtaining cultures (if possible): Adults: Ceftriaxone + Vancomycin (where penicillin-resistant pneumococci are possible); add Ampicillin or amoxicillin if over 50, immunocompromised, pregnant or alcohol-dependent (Listeria risk). Add Dexamethasone (0.15 mg/kg q6h for 2-4 days) before or with first antibiotic dose.",
      alternatives: "Adjust antibiotics based on culture results, local resistance patterns, and patient factors. Meropenem may be used in non-severe penicillin allergy; for anaphylactic beta-lactam allergy use vancomycin plus moxifloxacin or chloramphenicol, plus co-trimoxazole if Listeria cover is needed.",
      nonPharmacological: "Airway management, neurological monitoring, management of increased intracranial pressure if present, seizure precautions.",
      followUp: "Monitor neurological status, control seizures if present. Audiological assessment after recovery. Educational and neuropsychological assessment for children."
    },
    medications: [
      {
        name: "Ceftriaxone",
        class: "Third-generation cephalosporin",
        dosing: "2g IV every 12 hours (adults).",
        interactions: [
          "May displace bilirubin from albumin binding sites",
          "Potential for biliary sludging with prolonged use"
        ]
      },
      {
        name: "Dexamethasone",
        class: "Corticosteroid",
        dosing: "0.15 mg/kg IV q6h for 2-4 days, ideally before or with first antibiotic dose.",
        interactions: [
          "May mask signs of deterioration",
          "May reduce penetration of vancomycin into CSF"
        ]
      }
    ],
    warnings: [
      "Delay in antibiotic administration increases mortality risk",
      "CT before lumbar puncture only if focal neurological deficit, new seizures, papilledema, reduced consciousness, immunocompromise or known CNS disease; never delay antibiotics for imaging",
      "In suspected meningococcal disease, provide chemoprophylaxis to close contacts"
    ],
    referral: "Emergency hospital admission. Intensive care monitoring for patients with severe presentation, altered consciousness, or neurological deficits."
  },
  {
    id: "hypothyroidism",
    condition: "Hypothyroidism",
    category: "endocrine",
    overview: "A condition characterized by insufficient production of thyroid hormones by the thyroid gland, leading to a slowing of metabolic processes.",
    symptoms: [
      "Fatigue and lethargy",
      "Cold intolerance",
      "Weight gain despite decreased appetite",
      "Dry skin and hair",
      "Constipation",
      "Bradycardia",
      "Menstrual irregularities",
      "Memory impairment and depression"
    ],
    treatment: {
      firstLine: "Levothyroxine (T4) replacement therapy, starting at 1.6 mcg/kg/day (about 100-125 mcg daily for a 60-80 kg adult) in otherwise healthy adults under 65; 25-50 mcg daily if 65 or older or with heart disease. Lower starting doses in elderly or those with cardiac disease.",
      alternatives: "Combination T4/T3 therapy may be considered in selected patients with persistent symptoms despite normal TSH. Liothyronine (T3) alone rarely used except in myxedema coma.",
      nonPharmacological: "Take medication consistently, preferably in the morning on empty stomach. Take levothyroxine 30-60 minutes before breakfast and coffee; separate it from calcium, iron, antacids and bile-acid sequestrants by at least 4 hours.",
      followUp: "Check TSH 6-8 weeks after starting treatment or dose change, then annually once stable. Target TSH within normal range (typically 0.4-4.0 mIU/L)."
    },
    medications: [
      {
        name: "Levothyroxine",
        class: "Thyroid hormone replacement",
        dosing: "Initial: 1.6 mcg/kg/day (lower in elderly or cardiac disease). Titrate based on TSH levels.",
        interactions: [
          "Many drugs affect absorption: calcium/iron supplements, antacids, proton pump inhibitors",
          "Estrogens may increase thyroxine-binding globulin, requiring dose adjustment",
          "Cholestyramine, colestipol, and sucralfate bind to levothyroxine and decrease absorption"
        ]
      }
    ],
    warnings: [
      "Excessive replacement can cause thyrotoxicosis symptoms, osteoporosis, and atrial fibrillation",
      "In patients with known or suspected CAD, start at lower doses and increase gradually",
      "Pregnancy usually requires a dose increase; check TSH as soon as pregnancy is confirmed"
    ],
    referral: "Refer to endocrinologist for complicated cases, pregnancy, unusual cause of hypothyroidism, or difficulty achieving biochemical targets."
  },
  {
    id: "anemia",
    condition: "Iron Deficiency Anemia",
    category: "hematological",
    overview: "A condition where the blood lacks adequate healthy red blood cells due to insufficient iron.",
    symptoms: [
      "Fatigue and weakness",
      "Pale skin",
      "Shortness of breath",
      "Headaches and dizziness",
      "Cold hands and feet",
      "Brittle nails, hair loss",
      "Pica (craving non-nutritive substances)",
      "Restless legs syndrome"
    ],
    treatment: {
      firstLine: "Oral iron (ferrous sulfate 200-325mg, about 65mg elemental iron) once daily or on alternate days; more doses a day add side effects without better absorption. Continue for about 3 months after hemoglobin returns to normal to replenish stores.",
      alternatives: "IV iron for malabsorption, intolerance to oral preparations, non-compliance, or ongoing blood loss. Different oral formulations (ferrous gluconate, ferrous fumarate) may be better tolerated.",
      nonPharmacological: "Dietary iron intake (red meat, beans, leafy greens). Vitamin C with meals to enhance iron absorption. Avoid tea, coffee, calcium with iron supplements.",
      followUp: "Check hemoglobin after 2-4 weeks of therapy to confirm response. Investigate underlying cause if no response or recurrence."
    },
    warnings: [
      "Always investigate the cause of iron deficiency, especially in men and postmenopausal women where GI malignancy must be excluded",
      "Excessive iron supplementation can cause constipation and mask symptoms of colon cancer",
      "Avoid empiric iron supplementation without confirming deficiency"
    ],
    referral: "Refer to gastroenterology for evaluation of GI causes of iron deficiency. Hematology referral for refractory cases or if blood disorder suspected."
  },
  {
    id: "urolithiasis",
    condition: "Urolithiasis (Kidney Stones)",
    category: "urological",
    severity: "moderate",
    overview: "A condition characterized by the formation of stones in the kidneys, ureters, or bladder, often causing severe pain when they move or pass through the urinary tract.",
    symptoms: [
      "Severe, colicky flank pain radiating to groin",
      "Nausea and vomiting",
      "Hematuria (blood in urine)",
      "Dysuria (painful urination)",
      "Urinary frequency or urgency",
      "Fever and chills (if infection present)"
    ],
    treatment: {
      firstLine: "Pain management with NSAIDs (first-line) or opioid analgesics. Medical expulsive therapy with alpha-blockers (tamsulosin) for stones 5-10mm in ureter. Adequate hydration to promote stone passage.",
      alternatives: "Procedural interventions based on stone size/location: Extracorporeal shock wave lithotripsy (ESWL), ureteroscopy with laser lithotripsy, or percutaneous nephrolithotomy.",
      nonPharmacological: "Increased fluid intake (2-3L/day). Dietary modifications based on stone composition. Strain urine to collect stone for analysis.",
      followUp: "Follow-up imaging to confirm stone passage. Metabolic workup for recurrent stones. Prevention strategies based on stone composition."
    },
    medications: [
      {
        name: "Tamsulosin",
        class: "Alpha-blocker",
        dosing: "0.4mg orally once daily for promoting passage of distal ureteral stones.",
        interactions: [
          "May enhance hypotensive effects of antihypertensives",
          "CYP3A4 inhibitors may increase tamsulosin levels",
          "Contraindicated with strong CYP3A4 inhibitors like ketoconazole"
        ]
      }
    ],
    warnings: [
      "Fever with flank pain suggests infection (obstructive pyelonephritis) - a urological emergency requiring immediate decompression",
      "Inadequate pain control may require hospitalization",
      "Contrast studies contraindicated with renal insufficiency unless appropriate precautions taken"
    ],
    referral: "Urological consultation for stones >10mm, failed medical expulsive therapy, intractable pain, fever, solitary kidney, or renal insufficiency."
  },
  {
    id: "lupus",
    clinicianOnly: true,
    condition: "Systemic Lupus Erythematosus (SLE)",
    category: "rheumatological",
    overview: "A chronic autoimmune disease that can affect multiple organ systems, characterized by periods of flares and remissions.",
    symptoms: [
      "Fatigue",
      "Malar (butterfly) rash",
      "Photosensitivity",
      "Oral or nasal ulcers",
      "Arthritis",
      "Serositis (pleuritis or pericarditis)",
      "Renal involvement",
      "Neurological manifestations",
      "Hematologic abnormalities"
    ],
    treatment: {
      firstLine: "Hydroxychloroquine for most patients regardless of disease severity. NSAIDs for musculoskeletal symptoms. Glucocorticoids (lowest effective dose) for acute flares or organ-threatening disease.",
      alternatives: "Immunosuppressives based on organ involvement: methotrexate, azathioprine or mycophenolate; mycophenolate or low-dose cyclophosphamide for renal or CNS involvement. Belimumab or anifrolumab for active disease despite standard therapy; belimumab or a calcineurin inhibitor (e.g. voclosporin) added for lupus nephritis.",
      nonPharmacological: "Sun protection (SPF 50+, protective clothing). Regular exercise and balanced diet. Avoid smoking. Adequate rest during flares.",
      followUp: "Regular monitoring of disease activity using validated tools. Laboratory monitoring based on organ involvement and medications. Screen for comorbidities."
    },
    medications: [
      {
        name: "Hydroxychloroquine",
        class: "Antimalarial",
        dosing: "200-400mg daily (not exceeding 5mg/kg/day based on actual body weight).",
        interactions: [
          "QT prolongation with other QT-prolonging medications",
          "Increased risk of hypoglycemia with antidiabetic agents",
          "May increase levels of CYP2D6 substrates (e.g. metoprolol)"
        ]
      }
    ],
    warnings: [
      "Risk of retinal toxicity with hydroxychloroquine requires baseline and periodic ophthalmologic exams",
      "Immunosuppressives increase infection risk; consider prophylaxis during intensive immunosuppression",
      "Pregnancy requires special consideration; some medications contraindicated"
    ],
    referral: "Refer to rheumatologist for diagnosis and management. Multidisciplinary care often required (nephrology, dermatology, hematology)."
  },
];

// Medical category translation keys
const categoryKeys: Record<string, string> = {
  cardiovascular: "treatment.categories.cardiovascular",
  respiratory: "treatment.categories.respiratory",
  gastrointestinal: "treatment.categories.gastrointestinal",
  neurological: "treatment.categories.neurological",
  psychiatric: "treatment.categories.psychiatric",
  emergency: "treatment.categories.emergency",
  rheumatological: "treatment.categories.rheumatological",
  dermatological: "treatment.categories.dermatological",
  infectious: "treatment.categories.infectious",
  endocrine: "treatment.categories.endocrine",
  hematological: "treatment.categories.hematological",
  urological: "treatment.categories.urological",
};

export default function TreatmentGuidelines() {
  const { t } = useTranslation();
  const tx = useTx();
  const country = useCountry();
  const num = country.nums[0].number;
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    documentTitle: "Treatment guidelines - clinician reference",
    // @ts-ignore - the type definitions for react-to-print are outdated
    content: () => printRef.current,
  });

  const presentCategories = useMemo(() => Object.keys(categoryKeys).filter((c) => treatmentGuidelines.some((g) => g.category === c)), []);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return treatmentGuidelines.filter((g) =>
      (category === null || g.category === category) &&
      (!s || `${g.condition} ${tx(g.condition)} ${g.symptoms.map((x) => tx(x)).join(" ")} ${g.symptoms.join(" ")} ${(g.medications ?? []).map((m) => m.name).join(" ")}`.toLowerCase().includes(s)));
  }, [q, category]);

  const toggle = (id: string) => setOpen((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });
  const allOpen = list.length > 0 && list.every((g) => open.has(g.id));

  const chip = (active: boolean) =>
    `press h-12 px-5 rounded-full border font-semibold transition-colors whitespace-nowrap ${active ? "bg-primary border-primary text-primary-foreground" : "border-border bg-card hover:border-foreground"}`;
  const sevClass = (s: "mild" | "moderate" | "severe") =>
    s === "severe" ? "bg-primary text-primary-foreground" : s === "moderate" ? "bg-amber-400 text-black" : "bg-muted text-foreground";

  return (
    <section className="container mx-auto px-5 pt-10 md:pt-16">
      <p className="eyebrow text-primary fade-in">{t("v2.tgEyebrow", "Clinician reference")}</p>
      <h1 className="font-display font-extrabold uppercase text-[clamp(34px,8vw,120px)] leading-[0.9] [overflow-wrap:anywhere] [hyphens:auto] mt-3">
        <span className="line-mask"><span>{t("nav.treatment", "Treatment Guidelines")}</span></span>
      </h1>

      {/* the framing for everything on this page */}
      <div role="note" className="fade-in mt-8 rounded-[2rem] bg-primary text-primary-foreground p-6 md:p-10" style={{ "--d": "200ms" } as CSSProperties}>
        <div className="flex flex-wrap items-start gap-5">
          <span className="grid place-items-center w-14 h-14 rounded-2xl bg-white/15 shrink-0"><ShieldAlert className="w-7 h-7" /></span>
          <div className="flex-1 min-w-[240px]">
            <p className="font-display font-extrabold uppercase text-[clamp(26px,4vw,48px)] leading-[0.95]">
              {t("v2.tgBannerTitle", "Clinician reference - not for self-treatment.")}
            </p>
            <p className="mt-3 text-lg font-semibold">{t("v2.tgBannerNoSelf", "Do not self-medicate.")}</p>
            <p className="mt-2 max-w-3xl opacity-90">
              {t("v2.tgBannerBody", "This page is for doctors, nurses and other trained health professionals. Many of the medicines here (for example ceftriaxone, dexamethasone, isotretinoin, methotrexate, adalimumab and epinephrine from ampoules) are prescription-only or injectable and can cause serious harm if used without a clinician. Doses are summaries; always check local protocols and the product label.")}
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a href={`tel:${num.replace(/[\s-]/g, "")}`} className="press inline-flex items-center gap-2 h-12 px-5 rounded-full bg-white text-primary font-semibold">
            <Phone className="w-4 h-4" />{t("v2.tgEmergency", "Emergency? Call {{num}}", { num })}
          </a>
          <span className="text-sm opacity-90">{t("v2.tgPublic", "Members of the public: use the first-aid protocols, not this page.")}</span>
        </div>
      </div>

      <div className="fade-in sticky top-[72px] z-30 -mx-5 px-5 py-4 mt-8 bg-background/85 backdrop-blur-xl flex flex-wrap gap-2" style={{ "--d": "300ms" } as CSSProperties}>
        <label className="flex-1 min-w-[220px] flex items-center gap-3 h-12 rounded-full border border-border bg-card px-4 focus-within:border-foreground transition-colors">
          <Search className="w-5 h-5 text-muted-foreground" />
          <span className="sr-only">{t("v2.search", "Search")}</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("treatment.searchPlaceholder", "Search conditions or symptoms...")} className="flex-1 bg-transparent outline-none" />
        </label>
        <button type="button" onClick={() => setOpen(allOpen ? new Set() : new Set(list.map((g) => g.id)))} className={chip(false)}>
          {allOpen ? t("v2.collapseAll", "Collapse all") : t("v2.expandAll", "Expand all")}
        </button>
        <button type="button" onClick={() => handlePrint()} className={`${chip(false)} inline-flex items-center gap-2`}>
          <Printer className="w-4 h-4" />{t("treatment.print", "Print")}
        </button>
      </div>
      <div className="flex flex-wrap gap-2 mt-2">
        <button type="button" aria-pressed={category === null} onClick={() => setCategory(null)} className={chip(category === null)}>
          {t("treatment.allCategories", "All categories")}
        </button>
        {presentCategories.map((c) => (
          <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={chip(category === c)}>
            {t(categoryKeys[c])}
          </button>
        ))}
      </div>

      <div ref={printRef} className="mt-6 grid gap-3">
        <p className="hidden print:block font-semibold">{t("v2.tgBannerTitle", "Clinician reference - not for self-treatment.")} {t("v2.tgBannerNoSelf", "Do not self-medicate.")}</p>
        {list.map((g, i) => {
          const isOpen = open.has(g.id);
          return (
            <article key={g.id} className="fade-in rounded-2xl border border-border bg-card overflow-hidden print:break-inside-avoid" style={{ "--d": `${350 + Math.min(i, 8) * 50}ms` } as CSSProperties}>
              <button type="button" onClick={() => toggle(g.id)} aria-expanded={isOpen} className="w-full text-left p-5 md:p-6 flex items-start gap-4">
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-muted shrink-0"><Stethoscope className="w-6 h-6" /></span>
                <span className="flex-1 min-w-0">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t(categoryKeys[g.category] ?? g.category)}</span>
                    {g.severity && <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${sevClass(g.severity)}`}>{t(`treatment.severity.${g.severity}`)}</span>}
                    {g.clinicianOnly && (
                      <span className="inline-flex items-center gap-1 rounded-full border-2 border-primary text-primary px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide">
                        <ShieldAlert className="w-3 h-3" />{t("v2.tgClinicianOnly", "Clinician only")}
                      </span>
                    )}
                  </span>
                  <span className="block font-display font-bold text-xl md:text-2xl leading-tight mt-2">{tx(g.condition)}</span>
                  <span className="block text-sm text-muted-foreground mt-1 line-clamp-2">{tx(g.overview)}</span>
                </span>
                <ChevronDown className={`w-5 h-5 mt-1 shrink-0 transition-transform duration-300 print:hidden ${isOpen ? "rotate-180" : ""}`} />
              </button>

              {isOpen && (
                <div className="border-t border-border p-5 md:p-6 grid gap-6 text-sm">
                  {g.clinicianOnly && (
                    <p className="rounded-xl border-2 border-primary bg-primary/5 p-3 font-medium">
                      {t("v2.tgItemWarning", "For trained clinicians only. Prescription or injectable medicines. Do not self-medicate.")}
                      {g.id === "anaphylaxis" && <> {t("v2.tgAnaPublic", "Members of the public: use the person's own adrenaline auto-injector and call {{num}}.", { num })}</>}
                    </p>
                  )}
                  <div className="grid gap-6 lg:grid-cols-2">
                    <div>
                      <h3 className="eyebrow text-muted-foreground">{t("treatment.overview", "Overview")}</h3>
                      <p className="mt-2">{tx(g.overview)}</p>
                    </div>
                    <div>
                      <h3 className="eyebrow text-muted-foreground">{t("treatment.commonSymptoms", "Common symptoms")}</h3>
                      <ul className="mt-2 grid gap-1">{g.symptoms.map((s) => <li key={s} className="flex gap-2"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-foreground shrink-0" />{tx(s)}</li>)}</ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="eyebrow text-muted-foreground">{t("treatment.treatmentApproach", "Treatment approach")}</h3>
                    <dl className="mt-2 grid gap-3">
                      {([
                        ["firstLine", t("treatment.firstLine", "First line"), g.treatment.firstLine],
                        ["alternatives", t("treatment.alternatives", "Alternatives"), g.treatment.alternatives],
                        ["nonPharmacological", t("treatment.nonPharmacological", "Non-pharmacological"), g.treatment.nonPharmacological],
                        ["followUp", t("treatment.followUp", "Follow-up"), g.treatment.followUp],
                      ] as const).filter(([, , v]) => !!v).map(([k, label, v]) => (
                        <div key={k} className="rounded-xl bg-muted p-3">
                          <dt className="font-semibold">{label}</dt>
                          <dd className="mt-1">{tx(v)}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {g.medications && g.medications.length > 0 && (
                    <div>
                      <h3 className="eyebrow text-muted-foreground">{t("treatment.keyMedications", "Key medications")} <span className="normal-case tracking-normal font-normal">({t("v2.tgRef", "clinician reference")})</span></h3>
                      <div className="mt-2 grid gap-3 md:grid-cols-2">
                        {g.medications.map((m) => (
                          <div key={m.name} className="rounded-xl border border-border p-4">
                            <p className="font-display font-bold text-lg">{tx(m.name)}</p>
                            <p className="text-muted-foreground">{t("treatment.class", "Class")}: {tx(m.class)}</p>
                            <p className="mt-2"><span className="font-semibold">{t("treatment.dosing", "Dosing")}:</span> {tx(m.dosing)}</p>
                            {m.interactions && m.interactions.length > 0 && (
                              <div className="mt-2">
                                <p className="font-semibold">{t("treatment.interactions", "Interactions")}:</p>
                                <ul className="mt-1 grid gap-1 text-muted-foreground">{m.interactions.map((x) => <li key={x}>{tx(x)}</li>)}</ul>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {g.warnings && g.warnings.length > 0 && (
                    <div className="rounded-xl border-2 border-primary bg-primary/5 p-4">
                      <h3 className="flex items-center gap-2 font-display font-bold uppercase text-primary"><AlertTriangle className="w-4 h-4" />{t("treatment.importantConsiderations", "Important considerations")}</h3>
                      <ul className="mt-2 grid gap-1.5">{g.warnings.map((w) => <li key={w} className="flex gap-2 font-medium"><span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />{tx(w)}</li>)}</ul>
                    </div>
                  )}

                  {g.referral && (
                    <div>
                      <h3 className="eyebrow text-muted-foreground">{t("treatment.referralCriteria", "Referral criteria")}</h3>
                      <p className="mt-2">{tx(g.referral)}</p>
                    </div>
                  )}

                  {g.resources && g.resources.length > 0 && (
                    <div>
                      <h3 className="eyebrow text-muted-foreground">{t("treatment.additionalResources", "Additional resources")}</h3>
                      <ul className="mt-2 grid gap-1">
                        {g.resources.map((r) => (
                          <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium underline underline-offset-4 hover:text-primary">{tx(r.title)}<ExternalLink className="w-3.5 h-3.5" /></a></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
        {list.length === 0 && <p className="py-20 text-center text-muted-foreground">{t("treatment.noResults", "No treatment guidelines found matching your search criteria.")}</p>}
      </div>

      <div className="mt-12 flex items-start gap-4 rounded-2xl border border-border bg-card p-5 md:p-6 max-w-3xl">
        <AlertTriangle className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
        <div className="text-sm">
          <p className="font-semibold">{t("treatment.medicalDisclaimer", "Medical disclaimer")}</p>
          <p className="mt-1 text-muted-foreground">{t("treatment.infoNote", "These guidelines are simplified for quick reference. Treatment decisions should consider individual patient factors, local protocols, and current best practices.")}</p>
          <p className="mt-2 text-muted-foreground">{t("treatment.disclaimerText", "This information is provided for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.")}</p>
        </div>
      </div>
    </section>
  );
}
