"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { DoctorProfile } from "@/data/doctorDirectory";

const DOCTORS_PER_PAGE = 24;

type DoctorDirectoryProps = {
  doctors: DoctorProfile[];
  specialties: string[];
};

export function DoctorDirectory({ doctors, specialties }: DoctorDirectoryProps) {
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [page, setPage] = useState(1);

  const filteredDoctors = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    return doctors.filter((doctor) => {
      if (specialty && doctor.specialty !== specialty) return false;
      if (!searchTerm) return true;
      return [
        doctor.name,
        doctor.id,
        doctor.hospital,
        doctor.clinic,
        doctor.designation,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchTerm);
    });
  }, [doctors, query, specialty]);

  const pageCount = Math.max(1, Math.ceil(filteredDoctors.length / DOCTORS_PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const visibleDoctors = filteredDoctors.slice(
    (currentPage - 1) * DOCTORS_PER_PAGE,
    currentPage * DOCTORS_PER_PAGE,
  );

  function goToPage(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <div className="doctors-filters">
        <label className="doctors-search">
          <span>Search doctors</span>
          <input
            type="search"
            placeholder="Name, city, hospital or membership number"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
        </label>
        <label className="doctors-specialty">
          <span>Specialty</span>
          <select
            value={specialty}
            onChange={(event) => {
              setSpecialty(event.target.value);
              setPage(1);
            }}
          >
            <option value="">All specialties</option>
            {specialties.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
        </label>
      </div>

      <p className="doctors-directory-note" aria-live="polite">
        {filteredDoctors.length} {filteredDoctors.length === 1 ? "doctor" : "doctors"}
      </p>

      {visibleDoctors.length > 0 ? (
        <div className="doctors-grid">
          {visibleDoctors.map((doctor, index) => (
            <article className="doctor-card" key={doctor.slug}>
              <div className="doctor-portrait" aria-hidden="true">
                <span>{doctor.name.replace(/^Dr\.?\s*/i, "").slice(0, 1).toUpperCase()}</span>
              </div>
              <span className="doctor-index">
                {String((currentPage - 1) * DOCTORS_PER_PAGE + index + 1).padStart(3, "0")}
              </span>
              <h3>{doctor.name}</h3>
              <p className="doctor-card-specialty">{doctor.specialty}</p>
              <Link href={`/doctors/${doctor.slug}`}>
                View details <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="doctors-empty-state">No doctors match your search.</p>
      )}

      {pageCount > 1 && (
        <nav className="doctors-pagination" aria-label="Doctors pages">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => goToPage(currentPage - 1)}
          >
            Previous
          </button>
          <span aria-current="page">Page {currentPage} of {pageCount}</span>
          <button
            type="button"
            disabled={currentPage === pageCount}
            onClick={() => goToPage(currentPage + 1)}
          >
            Next
          </button>
        </nav>
      )}
    </>
  );
}
