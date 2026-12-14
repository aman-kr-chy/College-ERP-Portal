import React from 'react';
import Navbar from '../components/Navbar';
import LogoHeader from '../components/LogoHeader';

const DiplomaSyllabus = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <LogoHeader />
      <Navbar />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-teal-900 mb-4 tracking-tight">
              Diploma Syllabus
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive curriculum details for Diploma Engineering, Advanced Diploma, and Polytechnic programs.
            </p>
          </div>

          <div className="space-y-16">
            {/* Diploma Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-teal-700 to-emerald-600 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🎓</span> Diploma Courses
                </h2>
                <p className="text-teal-100 mt-2 font-medium">Duration: 1–3 Years (Depending on the Course)</p>
              </div>
              <div className="p-8">
                <div className="mb-8 p-6 bg-teal-50 rounded-xl border border-teal-100">
                  <h3 className="text-lg font-bold text-teal-900 mb-2">Course Overview</h3>
                  <p className="text-slate-700">
                    Diploma Engineering programs are career-oriented courses designed to provide students with practical knowledge and technical skills in their chosen field. These courses combine classroom learning, laboratory work, industrial training, and project-based education.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Semester I */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Communication Skills</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Computer Fundamentals</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Applied Mathematics</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Applied Science</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Engineering Drawing</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Workshop Practice</li>
                    </ul>
                  </div>
                  {/* Semester II */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Environmental Studies</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Basic Electrical Engineering</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Basic Electronics</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Engineering Mechanics</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Programming Fundamentals</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Practical & Laboratory</li>
                    </ul>
                  </div>
                  {/* Semester III */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Core Subject – I</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Core Subject – II</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Industrial Training</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Project Work</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Practical Examination</li>
                    </ul>
                  </div>
                  {/* Semester IV */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Advanced Core Subject</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Quality Control</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Industrial Management</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Entrepreneurship Development</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Practical Training</li>
                    </ul>
                  </div>
                  {/* Semester V */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester V</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Professional Elective – I</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Industrial Safety</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Project Management</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Internship</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Major Project – I</li>
                    </ul>
                  </div>
                  {/* Semester VI */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-teal-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VI</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Professional Elective – II</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Major Project</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Seminar</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Industrial Internship</li>
                      <li className="flex items-start gap-2"><span className="text-teal-500 font-bold">•</span> Viva Voce</li>
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-teal-50 rounded-xl p-6 border border-teal-100">
                    <h3 className="text-xl font-bold text-teal-900 mb-3 flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Examination Pattern
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-white text-teal-700 rounded-full shadow-sm text-sm font-medium">Internal Assessment</span>
                      <span className="px-3 py-1 bg-white text-teal-700 rounded-full shadow-sm text-sm font-medium">Mid-Semester Exam</span>
                      <span className="px-3 py-1 bg-white text-teal-700 rounded-full shadow-sm text-sm font-medium">End Semester Exam</span>
                      <span className="px-3 py-1 bg-white text-teal-700 rounded-full shadow-sm text-sm font-medium">Practical & Laboratory</span>
                      <span className="px-3 py-1 bg-white text-teal-700 rounded-full shadow-sm text-sm font-medium">Project Evaluation</span>
                      <span className="px-3 py-1 bg-white text-teal-700 rounded-full shadow-sm text-sm font-medium">Viva Voce</span>
                      <span className="px-3 py-1 bg-white text-teal-700 rounded-full shadow-sm text-sm font-medium">Industrial Training Report</span>
                    </div>
                  </div>
                  
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                    <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Career Opportunities
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Junior Engineer</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Technician</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Supervisor</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">CAD Designer</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Machine Operator</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Production Executive</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Government Technician</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Advanced Diploma Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-blue-700 to-indigo-600 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🎓</span> Advanced Diploma
                </h2>
                <p className="text-blue-100 mt-2 font-medium">Duration: 2–3 Years</p>
              </div>
              <div className="p-8">
                <div className="mb-8 p-6 bg-blue-50 rounded-xl border border-blue-100">
                  <h3 className="text-lg font-bold text-blue-900 mb-2">Course Overview</h3>
                  <p className="text-slate-700">
                    Advanced Diploma programs provide specialized technical and professional knowledge beyond a regular diploma. The curriculum emphasizes advanced practical training, industrial exposure, and modern technologies to prepare students for higher-level technical roles.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Semester I */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-blue-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Advanced Mathematics</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Communication Skills</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Computer Applications</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Engineering Science</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Technical Drawing</li>
                    </ul>
                  </div>
                  {/* Semester II */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-blue-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Core Technology – I</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Core Technology – II</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Engineering Workshop</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Industrial Visit</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Practical Training</li>
                    </ul>
                  </div>
                  {/* Semester III */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-blue-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Advanced Technical Subjects</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Project Planning</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Industrial Automation</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Quality Assurance</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Mini Project</li>
                    </ul>
                  </div>
                  {/* Semester IV */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-blue-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Advanced Professional Subjects</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Research Methodology</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Entrepreneurship</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Major Project</li>
                      <li className="flex items-start gap-2"><span className="text-blue-500 font-bold">•</span> Internship</li>
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                    <h3 className="text-xl font-bold text-blue-900 mb-3 flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Examination Pattern
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Internal Assessment</span>
                      <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Semester Theory Exam</span>
                      <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Practical Examination</span>
                      <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Industrial Training</span>
                      <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Project Submission</span>
                      <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Seminar Presentation</span>
                      <span className="px-3 py-1 bg-white text-blue-700 rounded-full shadow-sm text-sm font-medium">Viva Voce</span>
                    </div>
                  </div>
                  
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                    <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Career Opportunities
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Senior Technician</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Technical Supervisor</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Production Engineer</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Maintenance Engineer</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Design Technician</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Quality Control</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Technical Consultant</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Polytechnic Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-orange-600 to-rose-500 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🎓</span> Polytechnic
                </h2>
                <p className="text-orange-100 mt-2 font-medium">Duration: 3 Years (6 Semesters)</p>
              </div>
              <div className="p-8">
                <div className="mb-8 p-6 bg-orange-50 rounded-xl border border-orange-100">
                  <h3 className="text-lg font-bold text-orange-900 mb-2">Course Overview</h3>
                  <p className="text-slate-700">
                    Polytechnic programs offer diploma-level technical education with a strong focus on practical learning, engineering fundamentals, laboratory work, and industrial training. Students can also pursue lateral entry into the second year of B.Tech/B.E. after completing a Polytechnic diploma.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Semester I */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-orange-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Applied Mathematics – I</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Applied Physics</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Applied Chemistry</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> English Communication</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Engineering Drawing</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Workshop Practice</li>
                    </ul>
                  </div>
                  {/* Semester II */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-orange-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Applied Mathematics – II</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Basic Electrical Engineering</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Basic Electronics</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Engineering Mechanics</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Computer Programming</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Engineering Graphics</li>
                    </ul>
                  </div>
                  {/* Semester III */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-orange-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Core Engineering Subject – I</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Core Engineering Subject – II</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Manufacturing Process</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Material Science</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Practical Laboratory</li>
                    </ul>
                  </div>
                  {/* Semester IV */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-orange-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Core Engineering Subject – III</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Industrial Engineering</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> CAD/CAM</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Measurement & Instrumentation</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Mini Project</li>
                    </ul>
                  </div>
                  {/* Semester V */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-orange-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester V</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Professional Elective – I</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Industrial Management</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Environmental Engineering</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Internship</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Major Project – I</li>
                    </ul>
                  </div>
                  {/* Semester VI */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-orange-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VI</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Professional Elective – II</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Entrepreneurship Development</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Major Project</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Industrial Training</li>
                      <li className="flex items-start gap-2"><span className="text-orange-500 font-bold">•</span> Seminar & Viva Voce</li>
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

export default DiplomaSyllabus;
