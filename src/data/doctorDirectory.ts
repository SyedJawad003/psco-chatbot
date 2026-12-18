import rawDoctors from "./doctors.json";

export type DoctorProfile = {
  id: string;
  name: string;
  slug: string;
  designation: string;
  specialty: string;
  qualification: string;
  hospital: string;
  clinic: string;
};

const specialtyNames: Record<string, string> = {
  "med oncology": "Medical Oncology",
  "medical oncologist": "Medical Oncology",
  "medical oncology": "Medical Oncology",
  "clinical oncologist": "Clinical Oncology",
  "clinical oncology": "Clinical Oncology",
  "hematology oncology": "Hematology Oncology",
  hematology: "Hematology",
  "radiation oncology": "Radiation Oncology",
  nuclear: "Nuclear Medicine",
  "nuclear medicine": "Nuclear Medicine",
  "paeds oncology": "Paediatric Oncology",
  "diagnostic radiology": "Diagnostic Radiology",
};

function normalizeSpecialty(specialty: string): string {
  const value = specialty.trim().replace(/^t\s+/i, "");
  const key = value.toLowerCase();
  if (specialtyNames[key]) return specialtyNames[key];
  if (!value || ["fcps", "mo", "smo", "fcps trainee", "trainee fcps"].includes(key)) {
    return "Other";
  }
  return value;
}

function normalizeAddress(address: string): string {
  return address.replace(/;\s*/g, ", ");
}

export const doctors: DoctorProfile[] = rawDoctors.map((doctor) => ({
  ...doctor,
  specialty: normalizeSpecialty(doctor.specialty),
  hospital: normalizeAddress(doctor.hospital),
  clinic: normalizeAddress(doctor.clinic),
}));

export const specialties = [...new Set(doctors.map((doctor) => doctor.specialty))].sort();

const doctorsBySlug = new Map(doctors.map((doctor) => [doctor.slug, doctor]));

export function getDoctor(slug: string): DoctorProfile | undefined {
  return doctorsBySlug.get(slug);
}
