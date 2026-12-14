import React from 'react';
import Navbar from '../components/Navbar';
import LogoHeader from '../components/LogoHeader';

const ParamedicalSyllabus = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <LogoHeader />
      <Navbar />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-rose-900 mb-4 tracking-tight">
              Paramedical Syllabus
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive curriculum details for DMLT, BMLT, DOTA, BOTT, DPT, BPT, DRIT, and BRIT.
            </p>
          </div>

          <div className="space-y-16">
            
            {/* DMLT Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-rose-700 to-pink-600 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🧪</span> DMLT (Diploma in Medical Laboratory Technology)
                </h2>
                <p className="text-rose-100 mt-2 font-medium">Duration: 2 Years (4 Semesters)</p>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-rose-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Human Anatomy</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Human Physiology</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Basic Biochemistry</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Medical Terminology</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Communication Skills</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-rose-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Pathology</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Microbiology</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Hematology</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Clinical Biochemistry</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Laboratory Techniques</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-rose-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Immunology</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Blood Banking</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Histopathology</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Clinical Pathology</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Laboratory Management</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-rose-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Advanced Laboratory Technology</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Quality Control</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Hospital Management</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Clinical Internship</li>
                      <li className="flex items-start gap-2"><span className="text-rose-500 font-bold">•</span> Project & Viva</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                    Career Opportunities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Medical Laboratory Technician</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Pathology Lab Technician</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Blood Bank Technician</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Research Laboratory Assistant</span>
                  </div>
                </div>
              </div>
            </section>

            {/* BMLT Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-red-700 to-rose-600 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🔬</span> BMLT (Bachelor of Medical Laboratory Technology)
                </h2>
                <p className="text-red-100 mt-2 font-medium">Duration: 4 Years (8 Semesters)</p>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Rows 1 & 2 */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-red-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Human Anatomy</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Human Physiology</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Biochemistry</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> English</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Computer Applications</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-red-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Pathology</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Microbiology</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Clinical Biochemistry</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Medical Ethics</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Practical</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-red-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Hematology</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Histopathology</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Immunology</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Clinical Microbiology</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Practical</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-red-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Blood Banking</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Cytology</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Molecular Biology</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Instrumentation</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Practical</li>
                    </ul>
                  </div>
                  
                  {/* Rows 3 & 4 */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-red-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester V</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Clinical Laboratory Management</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Diagnostic Techniques</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Clinical Posting</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Research Methodology</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-red-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VI</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Advanced Hematology</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Clinical Toxicology</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Quality Assurance</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Internship</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-red-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VII</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Advanced Diagnostic Technology</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Hospital Administration</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Research Project</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-red-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VIII</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Internship</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Major Project</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Seminar</li>
                      <li className="flex items-start gap-2"><span className="text-red-500 font-bold">•</span> Viva Voce</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                    Career Opportunities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Medical Laboratory Technologist</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Research Assistant</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Laboratory Supervisor</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Quality Control Officer</span>
                  </div>
                </div>
              </div>
            </section>
            
            {/* DOTA Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-emerald-700 to-teal-500 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🏥</span> DOTA (Diploma in Operation Theatre Assistant)
                </h2>
                <p className="text-emerald-100 mt-2 font-medium">Duration: 2 Years (4 Semesters)</p>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-emerald-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Human Anatomy</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Human Physiology</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Basic Nursing</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Infection Control</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-emerald-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Surgical Instruments</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Operation Theatre Techniques</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Pharmacology</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Sterilization Procedures</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-emerald-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Anesthesia Technology</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Emergency Care</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Patient Care</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Practical Training</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-emerald-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> OT Management</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Hospital Administration</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Internship</li>
                      <li className="flex items-start gap-2"><span className="text-emerald-500 font-bold">•</span> Project & Viva</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                    Career Opportunities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">OT Assistant</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Surgical Assistant</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Hospital Technician</span>
                  </div>
                </div>
              </div>
            </section>

            {/* BOTT Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-teal-700 to-cyan-600 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🏥</span> BOTT (Bachelor in Operation Theatre Technology)
                </h2>
                <p className="text-teal-100 mt-2 font-medium">Duration: 4 Years (8 Semesters)</p>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Rows 1 & 2 */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Anatomy</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Physiology</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Biochemistry</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> English</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Pathology</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Pharmacology</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Microbiology</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Medical Ethics</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Surgical Procedures</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> OT Instruments</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Anesthesia Techniques</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Emergency Medicine</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Critical Care</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Clinical Posting</li>
                    </ul>
                  </div>
                  
                  {/* Rows 3 & 4 */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester V</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Advanced OT Technology</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Infection Control</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Hospital Management</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VI</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Cardiac OT</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Neurosurgery OT</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Orthopedic OT</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VII</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Research Methodology</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Project Work</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Clinical Internship</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VIII</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Internship</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Major Project</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Viva</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                    Career Opportunities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Operation Theatre Technologist</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Surgical Technologist</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Anesthesia Assistant</span>
                  </div>
                </div>
              </div>
            </section>
            
            {/* DPT Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-orange-600 to-amber-500 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🦴</span> DPT (Diploma in Physiotherapy)
                </h2>
                <p className="text-orange-100 mt-2 font-medium">Duration: 2 Years (4 Semesters)</p>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-orange-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Anatomy</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Physiology</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Psychology</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> English</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-orange-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Exercise Therapy</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Electrotherapy</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Biomechanics</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Pathology</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-orange-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Orthopedic Physiotherapy</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Neurology</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Rehabilitation</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-orange-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Clinical Training</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Community Physiotherapy</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Internship</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Viva</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                    Career Opportunities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Physiotherapy Assistant</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Rehabilitation Assistant</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Sports Therapy Assistant</span>
                  </div>
                </div>
              </div>
            </section>
            
            {/* BPT Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-amber-600 to-yellow-500 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🏃</span> BPT (Bachelor of Physiotherapy)
                </h2>
                <p className="text-amber-100 mt-2 font-medium">Duration: 4½ Years (8 Semesters + 6 Months Internship)</p>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Rows 1 & 2 */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-amber-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Anatomy</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Physiology</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Biochemistry</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Psychology</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-amber-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Pathology</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Microbiology</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Exercise Therapy</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Electrotherapy</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-amber-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Pharmacology</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Orthopedics</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Biomechanics</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Rehabilitation</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-amber-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> General Medicine</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> General Surgery</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Physiotherapy in Orthopedics</li>
                    </ul>
                  </div>
                  
                  {/* Rows 3 & 4 */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-amber-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester V</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Neurology</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Cardiopulmonary Physiotherapy</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Community Medicine</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-amber-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VI</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Sports Physiotherapy</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Pediatric Physiotherapy</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Research Methodology</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-amber-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VII</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Rehabilitation</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Hospital Management</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Project Work</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-amber-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VIII</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Clinical Internship</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Major Project</li>
                      <li className="flex items-start gap-2"><span className="text-amber-500 font-bold">•</span> Viva</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                    Career Opportunities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Physiotherapist</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Sports Physiotherapist</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Rehabilitation Specialist</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Consultant Physiotherapist</span>
                  </div>
                </div>
              </div>
            </section>
            
            {/* DRIT Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-purple-700 to-indigo-600 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🩻</span> DRIT (Diploma in Radiology & Imaging Technology)
                </h2>
                <p className="text-purple-100 mt-2 font-medium">Duration: 2 Years (4 Semesters)</p>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-purple-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Anatomy</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Physiology</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Radiation Physics</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Medical Terminology</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-purple-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Radiographic Positioning</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> X-Ray Techniques</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Radiation Protection</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Imaging Equipment</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-purple-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> CT Scan</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> MRI Basics</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Ultrasound Basics</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Clinical Training</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-purple-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Advanced Imaging</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Hospital Management</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Internship</li>
                      <li className="flex items-start gap-2"><span className="text-purple-500 font-bold">•</span> Project & Viva</li>
                    </ul>
                  </div>
                </div>
                
                <div className="mt-8 bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                    Career Opportunities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">X-Ray Technician</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">CT Scan Technician</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">MRI Technician</span>
                    <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Radiology Technician</span>
                  </div>
                </div>
              </div>
            </section>
            
            {/* BRIT Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-fuchsia-700 to-purple-600 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🩻</span> BRIT (Bachelor in Radiology & Imaging Technology)
                </h2>
                <p className="text-fuchsia-100 mt-2 font-medium">Duration: 4 Years (8 Semesters)</p>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Rows 1 & 2 */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-fuchsia-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Human Anatomy</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Human Physiology</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Biochemistry</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Medical Terminology</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-fuchsia-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Radiation Physics</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Radiographic Techniques</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Medical Electronics</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Practical</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-fuchsia-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Conventional Radiology</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Pathology</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Pharmacology</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Practical</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-fuchsia-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> CT Imaging</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> MRI Technology</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Radiation Biology</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Clinical Posting</li>
                    </ul>
                  </div>
                  
                  {/* Rows 3 & 4 */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-fuchsia-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester V</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Ultrasound Imaging</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Nuclear Medicine</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Mammography</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Research Methodology</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-fuchsia-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VI</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Interventional Radiology</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Radiation Safety</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Hospital Administration</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Clinical Training</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-fuchsia-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VII</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Advanced Imaging Techniques</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Quality Assurance</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Project Work</li>
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-fuchsia-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VIII</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Internship</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Major Project</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Seminar</li>
                      <li className="flex items-start gap-2"><span className="text-fuchsia-500 font-bold">•</span> Viva Voce</li>
                    </ul>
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

export default ParamedicalSyllabus;
