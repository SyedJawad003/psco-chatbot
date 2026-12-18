"use client";

import { useState, type FormEvent } from "react";

const designations = [
  "Professor",
  "Associate Professor",
  "Assistant Professor",
  "PMO",
  "SMO",
  "MO",
  "Resident",
  "Other",
];

const specialties = [
  "Clinical Oncology (Radiation Oncology)",
  "Medical Oncology",
  "Hematology",
  "Pediatric Oncology",
  "Nuclear Medicine",
  "Radiologist",
  "Medical Physicist",
  "Medical Technologists",
  "Others",
];

const documents = [
  { label: "Recent Photograph", name: "recent-photograph", required: true, accept: "image/*" },
  { label: "Complete Updated Resume", name: "updated-resume", required: true, accept: ".pdf,.doc,.docx" },
  { label: "Primary Qualification (Degree)", name: "primary-qualification", required: true, accept: ".pdf,.jpg,.jpeg,.png" },
  { label: "Current Appointment Letter", name: "appointment-letter", required: false, accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png" },
  { label: "Two Respective Field References", name: "field-references", required: false, accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png" },
];

export function MembershipApplicationForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(
      "Your application has not been submitted. This form is not connected to PSCO’s application service yet; your details and files have not been uploaded.",
    );
  }

  return (
    <section className="membership-form-card" aria-labelledby="membership-form-title">
      <div className="membership-form-heading">
        <div>
          <span className="directory-kicker">Membership application</span>
          <h2 id="membership-form-title">PSCO Membership Form</h2>
          <p>Enter your contact and professional details, then attach the requested documents.</p>
        </div>
        <span className="membership-form-mark" aria-hidden="true">PSCO</span>
      </div>

      <form className="membership-application-form" method="post" onSubmit={handleSubmit}>
        <div className="membership-fields-grid">
          <label className="membership-field" htmlFor="member-name">
            <span>Name <span className="required-mark" aria-hidden="true">*</span></span>
            <input id="member-name" name="name" type="text" autoComplete="name" required />
          </label>

          <label className="membership-field" htmlFor="member-designation">
            <span>Designation</span>
            <select id="member-designation" name="designation" defaultValue="">
              <option value="" disabled>Select designation</option>
              {designations.map((designation) => (
                <option key={designation} value={designation}>{designation}</option>
              ))}
            </select>
          </label>

          <label className="membership-field" htmlFor="member-speciality">
            <span>Speciality</span>
            <select id="member-speciality" name="speciality" defaultValue="">
              <option value="" disabled>Select speciality</option>
              {specialties.map((speciality) => (
                <option key={speciality} value={speciality}>{speciality}</option>
              ))}
            </select>
          </label>

          <label className="membership-field" htmlFor="member-qualification">
            <span>Qualification</span>
            <input id="member-qualification" name="qualification" type="text" />
          </label>

          <label className="membership-field membership-field-wide" htmlFor="member-residence-address">
            <span>Address (Residence)</span>
            <input id="member-residence-address" name="residence-address" type="text" autoComplete="street-address" />
          </label>

          <label className="membership-field" htmlFor="member-hospital-address">
            <span>Address (Hospital)</span>
            <input id="member-hospital-address" name="hospital-address" type="text" />
          </label>

          <label className="membership-field" htmlFor="member-residence-phone">
            <span>Phone (Residence)</span>
            <input id="member-residence-phone" name="residence-phone" type="tel" autoComplete="tel" />
          </label>

          <label className="membership-field" htmlFor="member-hospital-phone">
            <span>Phone (Hospital)</span>
            <input id="member-hospital-phone" name="hospital-phone" type="tel" />
          </label>

          <label className="membership-field" htmlFor="member-clinic-address">
            <span>Address (Clinic)</span>
            <input id="member-clinic-address" name="clinic-address" type="text" />
          </label>

          <label className="membership-field" htmlFor="member-phone">
            <span>Phone <span className="required-mark" aria-hidden="true">*</span></span>
            <input id="member-phone" name="phone" type="tel" autoComplete="tel" required />
          </label>

          <label className="membership-field" htmlFor="member-clinic-phone">
            <span>Phone (Clinic)</span>
            <input id="member-clinic-phone" name="clinic-phone" type="tel" />
          </label>

          <label className="membership-field" htmlFor="member-email">
            <span>Email <span className="required-mark" aria-hidden="true">*</span></span>
            <input id="member-email" name="email" type="email" autoComplete="email" required />
          </label>

          <label className="membership-field" htmlFor="member-reference">
            <span>Reference</span>
            <input id="member-reference" name="reference" type="text" />
          </label>
        </div>

        <div className="membership-upload-section">
          <div className="membership-upload-heading">
            <span className="directory-kicker">Supporting documents</span>
            <h3>Please Upload Following Documents</h3>
            <p>Attach a file for each required item. Required items are marked with an asterisk.</p>
          </div>
          <div className="membership-upload-grid">
            {documents.map((document) => {
              const id = `member-${document.name}`;

              return (
                <label className="membership-upload-field" htmlFor={id} key={document.name}>
                  <span>
                    {document.label}
                    {document.required && <span className="required-mark" aria-hidden="true"> *</span>}
                  </span>
                  <input
                    accept={document.accept}
                    id={id}
                    name={document.name}
                    required={document.required}
                    type="file"
                  />
                </label>
              );
            })}
          </div>
        </div>

        <div className="membership-form-submit">
          <button className="membership-submit-button" type="submit">
            Submit application <span aria-hidden="true">→</span>
          </button>
          <p>
            Form submission is not connected yet. No information or documents
            are sent or saved by this page.
          </p>
        </div>
        <p aria-live="polite" className="membership-form-status" role="status">
          {status}
        </p>
      </form>
    </section>
  );
}
