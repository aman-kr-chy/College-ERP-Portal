import React from 'react';
import Navbar from '../components/Navbar';
import LogoHeader from '../components/LogoHeader';

const NursingSyllabus = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <LogoHeader />
      <Navbar />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4 tracking-tight">
              Nursing Syllabus
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive curriculum details for B.Sc. Nursing, GNM, and ANM programs.
            </p>
          </div>

          <div className="space-y-16">
            {/* B.Sc. Nursing Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-blue-700 to-blue-500 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">👩‍⚕️</span> B.Sc. Nursing (4 Years – 8 Semesters)
                </h2>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Semester I */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-blue-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Communicative English</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Applied Anatomy</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Applied Physiology</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Applied Psychology</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Applied Sociology</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Nursing Foundation – I</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> First Aid</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Clinical Posting</li>
                    </ul>
                  </div>
                  {/* Semester II */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-blue-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Applied Biochemistry</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Applied Nutrition & Dietetics</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Nursing Foundation – II</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Health/Nursing Informatics</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Clinical Practical</li>
                    </ul>
                  </div>
                  {/* Semester III */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-blue-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Microbiology & Infection Control</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Pharmacology – I</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Pathology – I</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Adult Health Nursing – I</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Clinical Posting</li>
                    </ul>
                  </div>
                  {/* Semester IV */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-blue-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Pharmacology – II</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Pathology – II</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Genetics</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Adult Health Nursing – II</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Professional & Bioethics</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Clinical Training</li>
                    </ul>
                  </div>
                  {/* Semester V */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-blue-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester V</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Child Health Nursing – I</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Mental Health Nursing – I</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Community Health Nursing – I</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Nursing Education</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Intro to Forensic Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Clinical Posting</li>
                    </ul>
                  </div>
                  {/* Semester VI */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-blue-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VI</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Child Health Nursing – II</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Mental Health Nursing – II</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Nursing Mgmt & Leadership</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Midwifery & Obstetrical – I</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Clinical Posting</li>
                    </ul>
                  </div>
                  {/* Semester VII */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-blue-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VII</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Community Health Nursing – II</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Nursing Research & Statistics</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Midwifery & Obstetrical – II</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Internship Preparation</li>
                    </ul>
                  </div>
                  {/* Semester VIII */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-blue-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VIII</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Internship</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Intensive Clinical Training</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Community Posting</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Hospital Management</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Nursing Administration</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Project/Log Book Submission</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 bg-blue-50 rounded-xl p-6 border border-blue-100">
                  <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Examination Pattern
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Theory Examination</span>
                    <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Practical Examination</span>
                    <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Clinical Assessment</span>
                    <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Internal Assessment</span>
                    <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Viva Voce</span>
                    <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Internship Evaluation</span>
                  </div>
                </div>
              </div>
            </section>

            {/* GNM Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-emerald-600 to-teal-500 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">👩‍⚕️</span> GNM (General Nursing & Midwifery)
                </h2>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* First Year */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-emerald-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">First Year</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="font-semibold text-emerald-700 mt-2">Bio Sciences</li>
                      <li className="flex items-start gap-2 pl-2"><span className="text-emerald-500">•</span> Anatomy & Physiology</li>
                      <li className="flex items-start gap-2 pl-2"><span className="text-emerald-500">•</span> Microbiology</li>
                      <li className="font-semibold text-emerald-700 mt-3">Behavioural Sciences</li>
                      <li className="flex items-start gap-2 pl-2"><span className="text-emerald-500">•</span> Psychology & Sociology</li>
                      <li className="font-semibold text-emerald-700 mt-3">Nursing Foundation</li>
                      <li className="flex items-start gap-2 pl-2"><span className="text-emerald-500">•</span> Fundamentals of Nursing & First Aid</li>
                      <li className="font-semibold text-emerald-700 mt-3">Community Health</li>
                      <li className="flex items-start gap-2 pl-2"><span className="text-emerald-500">•</span> Comm. Health Nursing</li>
                      <li className="flex items-start gap-2 pl-2"><span className="text-emerald-500">•</span> Environmental Hygiene</li>
                      <li className="flex items-start gap-2 pl-2"><span className="text-emerald-500">•</span> Nutrition</li>
                      <li className="font-semibold text-emerald-700 mt-3">Communication</li>
                      <li className="flex items-start gap-2 pl-2"><span className="text-emerald-500">•</span> English, Health Ed., Comm. Skills, Computer</li>
                    </ul>
                  </div>
                  {/* Second Year */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-emerald-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Second Year</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Medical Surgical Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Pharmacology</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Mental Health Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Child Health Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Communicable Diseases</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Orthopedic Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Ophthalmic Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> ENT Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Clinical Practice</li>
                    </ul>
                  </div>
                  {/* Third Year */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-emerald-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Third Year</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Midwifery & Gynecological Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Community Health Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Nursing Education</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Intro to Research & Statistics</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Nursing Administration</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Ward Management</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Professional Trends & Ethics</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Internship</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 bg-emerald-50 rounded-xl p-6 border border-emerald-100">
                  <h3 className="text-xl font-bold text-emerald-900 mb-3 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Examination Pattern
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1 bg-white text-emerald-700 rounded-full shadow-sm text-sm font-medium">Theory Papers</span>
                    <span className="px-3 py-1 bg-white text-emerald-700 rounded-full shadow-sm text-sm font-medium">Practical Examination</span>
                    <span className="px-3 py-1 bg-white text-emerald-700 rounded-full shadow-sm text-sm font-medium">Clinical Evaluation</span>
                    <span className="px-3 py-1 bg-white text-emerald-700 rounded-full shadow-sm text-sm font-medium">Internal Assessment</span>
                    <span className="px-3 py-1 bg-white text-emerald-700 rounded-full shadow-sm text-sm font-medium">Viva Voce</span>
                    <span className="px-3 py-1 bg-white text-emerald-700 rounded-full shadow-sm text-sm font-medium">Internship Assessment</span>
                  </div>
                </div>
              </div>
            </section>

            {/* ANM Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-purple-600 to-indigo-500 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">👩‍⚕️</span> ANM (Auxiliary Nurse Midwifery)
                </h2>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* First Year */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-purple-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">First Year</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Community Health Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Health Promotion</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Primary Health Care Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Child Health Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Midwifery</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Health Centre Management</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Nutrition</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Environmental Sanitation</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Infection Prevention</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Clinical Practice</li>
                    </ul>
                  </div>
                  {/* Second Year */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-purple-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Second Year</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Medical Surgical Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Mental Health Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Communicable Diseases</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> First Aid</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Health Education</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Professional Trends</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Community Posting</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Internship</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Practical Training</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 bg-purple-50 rounded-xl p-6 border border-purple-100">
                  <h3 className="text-xl font-bold text-purple-900 mb-3 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Examination Pattern
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <span className="px-3 py-1 bg-white text-purple-700 rounded-full shadow-sm text-sm font-medium">Theory Examination</span>
                    <span className="px-3 py-1 bg-white text-purple-700 rounded-full shadow-sm text-sm font-medium">Practical Examination</span>
                    <span className="px-3 py-1 bg-white text-purple-700 rounded-full shadow-sm text-sm font-medium">Community Health Assessment</span>
                    <span className="px-3 py-1 bg-white text-purple-700 rounded-full shadow-sm text-sm font-medium">Clinical Evaluation</span>
                    <span className="px-3 py-1 bg-white text-purple-700 rounded-full shadow-sm text-sm font-medium">Viva Voce</span>
                    <span className="px-3 py-1 bg-white text-purple-700 rounded-full shadow-sm text-sm font-medium">Internship Assessment</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NursingSyllabus;
