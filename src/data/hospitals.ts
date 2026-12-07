// Hospitals with a 24-hour emergency department, checked against each hospital's own site,
// government listings and OpenStreetMap (Dec 2026). No bed counts, ratings or certifications.
// `phone` is the emergency department line when one is published, otherwise the main switchboard.
// A hospital whose phone could not be verified has none listed: directions still work.
export type Hospital = { id: string; name: string; local?: string; city: string; country: string; lat: number; lng: number; phone?: string; website?: string; note?: string };

export const hospitals: Hospital[] = [
  { id: "mn-001", name: "National Center for Maternal and Child Health", local: "Эх, хүүхдийн эрүүл мэндийн үндэсний төв", city: "Ulaanbaatar", country: "Mongolia", lat: 47.926, lng: 106.890, phone: "+976 11 362715", website: "https://www.ehemut.mn", note: "Children and maternity" },
  { id: "mn-002", name: "First Central Hospital of Mongolia", local: "Улсын Нэгдүгээр Төв Эмнэлэг", city: "Ulaanbaatar", country: "Mongolia", lat: 47.916, lng: 106.925, website: "https://www.unte.moh.gov.mn" },
  { id: "mn-003", name: "Intermed Hospital", local: "Интермед эмнэлэг", city: "Ulaanbaatar", country: "Mongolia", lat: 47.898, lng: 106.905, phone: "+976 7701 1111", website: "https://www.intermed.mn" },
  { id: "mn-004", name: "Orkhon Regional Diagnostic and Treatment Center", local: "Орхон аймгийн Бүсийн оношилгоо, эмчилгээний төв", city: "Erdenet", country: "Mongolia", lat: 49.037, lng: 104.053 },
  { id: "mn-005", name: "Darkhan General Hospital", local: "Дархан нэгдсэн эмнэлэг", city: "Darkhan", country: "Mongolia", lat: 49.456, lng: 105.966, phone: "+976 7766 1103", website: "https://www.mohs.da.gov.mn" },
  { id: "mn-008", name: "Dornod Regional Diagnostic and Treatment Center", local: "Дорнод аймгийн Бүсийн оношилгоо эмчилгээний төв", city: "Choibalsan", country: "Mongolia", lat: 48.068, lng: 114.524, phone: "+976 7058 3201", website: "https://dornodboet.gov.mn" },
  { id: "mn-009", name: "N. Baasanjav Western Regional Diagnostic and Treatment Center", local: "Н.Баасанжавын нэрэмжит Бүсийн оношилгоо эмчилгээний төв", city: "Khovd", country: "Mongolia", lat: 48.004, lng: 91.633 },
  { id: "jp-001", name: "The University of Tokyo Hospital", local: "東京大学医学部附属病院", city: "Tokyo", country: "Japan", lat: 35.712, lng: 139.765, phone: "+81 3-3815-5411", website: "https://www.h.u-tokyo.ac.jp" },
  { id: "au-001", name: "The Royal Melbourne Hospital", city: "Melbourne", country: "Australia", lat: -37.799, lng: 144.956, phone: "+61 3 9342 7000", website: "https://www.thermh.org.au", note: "Ask the switchboard for Emergency" },
  { id: "ca-001", name: "Toronto General Hospital", city: "Toronto", country: "Canada", lat: 43.659, lng: -79.388, phone: "+1 416-340-3946", website: "https://www.uhn.ca", note: "Emergency entrance: 190 Elizabeth St" },
  { id: "us-001", name: "The Johns Hopkins Hospital", city: "Baltimore", country: "United States", lat: 39.296, lng: -76.592, phone: "+1 410-955-5000", website: "https://www.hopkinsmedicine.org" },
  { id: "us-002", name: "Mayo Clinic Hospital, Saint Marys Campus", city: "Rochester", country: "United States", lat: 44.019, lng: -92.481, phone: "+1 507-255-5123", website: "https://www.mayoclinic.org" },
  { id: "us-003", name: "Massachusetts General Hospital", city: "Boston", country: "United States", lat: 42.363, lng: -71.069, phone: "+1 617-724-4100", website: "https://www.massgeneral.org" },
  { id: "us-004", name: "Cleveland Clinic Main Campus", city: "Cleveland", country: "United States", lat: 41.502, lng: -81.620, phone: "+1 216-445-4500", website: "https://my.clevelandclinic.org" },
  { id: "us-005", name: "Cedars-Sinai Medical Center", city: "Los Angeles", country: "United States", lat: 34.075, lng: -118.381, phone: "+1 310-423-3277", website: "https://www.cedars-sinai.org" },
  { id: "us-007", name: "The Mount Sinai Hospital", city: "New York", country: "United States", lat: 40.790, lng: -73.953, phone: "+1 212-241-6639", website: "https://www.mountsinai.org" },
  { id: "us-008", name: "Ronald Reagan UCLA Medical Center", city: "Los Angeles", country: "United States", lat: 34.067, lng: -118.447, phone: "+1 310-825-2111", website: "https://www.uclahealth.org" },
  { id: "us-009", name: "NewYork-Presbyterian/Weill Cornell Medical Center", city: "New York", country: "United States", lat: 40.765, lng: -73.954, phone: "+1 212-746-5026", website: "https://www.nyp.org" },
  { id: "us-010", name: "Seattle Children's Hospital", city: "Seattle", country: "United States", lat: 47.663, lng: -122.283, phone: "+1 206-987-8811", website: "https://www.seattlechildrens.org", note: "Children" },
  { id: "us-011", name: "Houston Methodist Hospital", city: "Houston", country: "United States", lat: 29.711, lng: -95.399, phone: "+1 713-790-3311", website: "https://www.houstonmethodist.org" },
  { id: "us-012", name: "Vanderbilt University Medical Center", city: "Nashville", country: "United States", lat: 36.141, lng: -86.802, phone: "+1 615-322-5000", website: "https://www.vumc.org" },
  { id: "us-013", name: "University Hospital, Michigan Medicine", city: "Ann Arbor", country: "United States", lat: 42.285, lng: -83.729, phone: "+1 734-936-6666", website: "https://www.uofmhealth.org" },
  { id: "us-014", name: "Duke University Hospital", city: "Durham", country: "United States", lat: 36.007, lng: -78.937, phone: "+1 919-684-8111", website: "https://www.dukehealth.org" },
  { id: "us-015", name: "Stanford Hospital", city: "Stanford", country: "United States", lat: 37.434, lng: -122.175, phone: "+1 650-723-5111", website: "https://stanfordhealthcare.org" },
];
