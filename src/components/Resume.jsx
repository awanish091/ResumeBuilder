import React from "react";
import { resumeData } from "../data/resumeData";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaBirthdayCake,
  FaFlag,
  FaLanguage,
  FaTools,
  FaCertificate,
} from "react-icons/fa";

// Centralized font size control
const fontSizes = {
  headerName: "text-3xl sm:text-4xl",
  headerSub: "text-sm sm:text-base",
  sectionTitle: "text-lg sm:text-xl",
  jobTitle: "text-base sm:text-lg",
  bodyText: "text-[16px] sm:text-[14px]",

  smallText: "text-[14px] sm:text-[12px]",
};

const Resume = () => {
  const candidateName = Object.keys(resumeData)[0];
  const data = resumeData[candidateName];

  const {
    contact_details = {},
    profile_summary,
    employment_history = [],
    skills = [],
    certifications = [],
    education = [],
  } = data;

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden font-sans">
      {/* HEADER */}
      <div className="flex flex-col items-center text-center p-6 border-b border-gray-300">
        <div className="w-24 h-24 sm:w-32 sm:h-32 mb-3">
          <img
            src="https://kylebondeson.com/wp-content/uploads/2023/03/Chicaqgo-Headshots-0258-2.jpg"
            alt={`${candidateName} headshot`}
            className="w-full h-full object-cover rounded-full border-4 border-gray-200"
          />
        </div>
        <h1 className={`${fontSizes.headerName} font-bold`}>{candidateName}</h1>
        {contact_details.location && (
          <p
            className={`text-gray-600 flex flex-wrap items-center justify-center gap-2 mt-1 ${fontSizes.headerSub}`}
          >
            <FaMapMarkerAlt className="text-gray-500" />{" "}
            {contact_details.location}
            {contact_details.phone && (
              <>
                <FaPhone className="text-gray-500" /> {contact_details.phone}
              </>
            )}
          </p>
        )}
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-col sm:flex-row">
        {/* LEFT COLUMN */}
        <div className="bg-gray-100 p-4 sm:p-6 space-y-4 sm:space-y-6 sm:w-1/3 border-b sm:border-b-0 sm:border-r border-gray-300">
          {/* Contact */}
          <div>
            <h2 className={`${fontSizes.sectionTitle} font-semibold mb-2`}>
              Contact
            </h2>
            <ul className={`space-y-2 text-gray-800 ${fontSizes.bodyText}`}>
              {contact_details.email && (
                <li className="flex items-center gap-2">
                  <FaEnvelope className="text-gray-500" />{" "}
                  {contact_details.email}
                </li>
              )}
              {contact_details.location && (
                <li className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-gray-500" />{" "}
                  {contact_details.location}
                </li>
              )}
              {contact_details.phone && (
                <li className="flex items-center gap-2">
                  <FaPhone className="text-gray-500" /> {contact_details.phone}
                </li>
              )}

              {contact_details.date_of_birth && (
                <li className="flex items-center gap-2">
                  <FaBirthdayCake className="text-gray-500" />{" "}
                  {contact_details.date_of_birth}
                </li>
              )}
              {contact_details.nationality && (
                <li className="flex items-center gap-2">
                  <FaFlag className="text-gray-500" />{" "}
                  {contact_details.nationality}
                </li>
              )}
              {contact_details.languages?.length > 0 && (
                <li className="flex items-center gap-2">
                  <FaLanguage className="text-gray-500" />{" "}
                  {contact_details.languages.join(", ")}
                </li>
              )}
            </ul>
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2 className={`${fontSizes.sectionTitle} font-semibold mb-2`}>
                Skills
              </h2>
              <ul className={`space-y-1 ${fontSizes.bodyText}`}>
                {skills.map((skill, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <FaTools className="text-gray-500" /> {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div>
              <h2 className={`${fontSizes.sectionTitle} font-semibold mb-2`}>
                Certifications
              </h2>
              <ul className="space-y-2">
                {certifications.map((cert, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <FaCertificate className="text-gray-500 mt-1" />
                    <div>
                      <strong className={fontSizes.bodyText}>
                        {cert.name}
                      </strong>
                      <div className={`${fontSizes.smallText} text-gray-600`}>
                        {cert.issuer}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 sm:w-2/3">
          {/* Profile Summary */}
          {profile_summary && (
            <div>
              <h2
                className={`${fontSizes.sectionTitle} font-semibold border-b pb-1 mb-3`}
              >
                Profile Summary
              </h2>
              <p
                className={`${fontSizes.bodyText} text-gray-700 leading-relaxed`}
              >
                {profile_summary}
              </p>
            </div>
          )}

          {/* Employment History */}
          {employment_history.length > 0 && (
            <div>
              <h2
                className={`${fontSizes.sectionTitle} font-semibold border-b pb-1 mb-3`}
              >
                Employment History
              </h2>
              {employment_history.map((job, idx) => (
                <div key={idx} className="mb-5">
                  <h3 className={`${fontSizes.jobTitle} font-bold`}>
                    {job.position} – {job.company}
                  </h3>
                  <p className={`${fontSizes.smallText} text-gray-500`}>
                    {job.location} | {job.start_date} – {job.end_date}
                  </p>
                  <ul
                    className={`list-disc ml-6 mt-1 text-gray-700 space-y-1 ${fontSizes.bodyText}`}
                  >
                    {job.responsibilities?.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div>
              <h2
                className={`${fontSizes.sectionTitle} font-semibold border-b pb-1 mb-3`}
              >
                Education
              </h2>
              {education.map((edu, idx) => (
                <div key={idx} className="mb-3">
                  <p className={`${fontSizes.bodyText} font-semibold`}>
                    {edu.degree || edu.training} – {edu.institution}
                  </p>
                  <p className={`${fontSizes.smallText} text-gray-500`}>
                    {edu.start_date} – {edu.end_date}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Resume;
