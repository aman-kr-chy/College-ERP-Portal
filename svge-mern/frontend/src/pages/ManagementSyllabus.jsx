import React from 'react';
import Navbar from '../components/Navbar';
import LogoHeader from '../components/LogoHeader';

const ManagementSyllabus = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <LogoHeader />
      <Navbar />

      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-900 mb-4 tracking-tight">
              Management Syllabus
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive curriculum details for BBA, BCA, MBA, MCA, and PGDM programs.
            </p>
          </div>

          <div className="space-y-16">
            {/* BBA Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-indigo-700 to-blue-600 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🎓</span> Bachelor of Business Administration (BBA)
                </h2>
                <p className="text-indigo-100 mt-2 font-medium">Duration: 3 Years (6 Semesters)</p>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Semester I */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-indigo-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Principles of Management</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Financial Accounting</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Business Economics</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Business Mathematics</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Business Communication</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Computer Applications in Business</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Environmental Studies</li>
                    </ul>
                  </div>
                  {/* Semester II */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-indigo-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Marketing Management</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Organizational Behaviour</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Business Statistics</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Cost Accounting</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Business Law</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Human Resource Management</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Communication Skills</li>
                    </ul>
                  </div>
                  {/* Semester III */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-indigo-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Financial Management</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Consumer Behaviour</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Company Law</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Operations Management</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Management Information Systems (MIS)</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Entrepreneurship Development</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Research Methodology</li>
                    </ul>
                  </div>
                  {/* Semester IV */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-indigo-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> International Business</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Income Tax</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Business Ethics & Corporate Governance</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Supply Chain Management</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Retail Management</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> E-Commerce</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Project Work – I</li>
                    </ul>
                  </div>
                  {/* Semester V */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-indigo-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester V</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Strategic Management</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Digital Marketing</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Banking & Insurance</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Investment Management</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Sales & Distribution Management</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Elective-I</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Summer Internship</li>
                    </ul>
                  </div>
                  {/* Semester VI */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-indigo-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester VI</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Business Analytics</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> International Marketing</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Corporate Finance</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Leadership & Team Building</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Elective-II</li>
                      <li className="flex items-start gap-2"><span className="text-indigo-500 font-bold">•</span> Major Project & Viva Voce</li>
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
                    <h3 className="text-xl font-bold text-indigo-900 mb-3 flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Examination Pattern
                    </h3>
                    <ul className="space-y-2 text-indigo-800">
                      <li className="flex items-center gap-2"><span>▪</span> Internal Assessment: 30–40%</li>
                      <li className="flex items-center gap-2"><span>▪</span> End Semester Examination: 60–70%</li>
                      <li className="flex items-center gap-2"><span>▪</span> Assignments & Presentations</li>
                      <li className="flex items-center gap-2"><span>▪</span> Case Study Analysis</li>
                      <li className="flex items-center gap-2"><span>▪</span> Project Report, Viva Voce & Internship Evaluation</li>
                    </ul>
                  </div>
                  
                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                    <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Career Opportunities
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Business Development</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Marketing Executive</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">HR Executive</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Financial Analyst</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Operations Executive</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Sales Manager</span>
                      <span className="px-3 py-1 bg-white text-slate-700 rounded-full border border-slate-200 text-sm font-medium">Entrepreneur</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* MBA Section */}
            <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
              <div className="bg-gradient-to-r from-violet-700 to-fuchsia-600 py-6 px-8">
                <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                  <span className="text-4xl">🎓</span> Master of Business Administration (MBA)
                </h2>
                <p className="text-violet-100 mt-2 font-medium">Duration: 2 Years (4 Semesters)</p>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Semester I */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-violet-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester I</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Principles of Management</li>
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Managerial Economics</li>
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Financial Accounting</li>
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Organizational Behaviour</li>
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Quantitative Techniques</li>
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Business Communication</li>
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Information Technology for Managers</li>
                    </ul>
                  </div>
                  {/* Semester II */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-violet-500 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester II</h3>
                    <ul className="space-y-2 text-slate-600">
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Marketing Management</li>
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Financial Management</li>
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Human Resource Management</li>
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Operations Management</li>
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Business Research Methods</li>
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Business Law</li>
                      <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Management Information Systems (MIS)</li>
                    </ul>
                  </div>
                  {/* Semester III */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-violet-500 hover:shadow-md transition-shadow md:col-span-2">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester III</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                      <div>
                        <h4 className="font-bold text-violet-800 mb-3 text-lg">Core Subjects</h4>
                        <ul className="space-y-2 text-slate-600">
                          <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Strategic Management</li>
                          <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> International Business</li>
                          <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Entrepreneurship Development</li>
                          <li className="flex items-start gap-2"><span className="text-violet-500 font-bold">•</span> Business Ethics & Corporate Governance</li>
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-bold text-violet-800 mb-3 text-lg">Specialization (Choose One)</h4>
                        <div className="space-y-3 h-48 overflow-y-auto pr-2 custom-scrollbar">
                          <div className="bg-white p-3 rounded border border-slate-100 shadow-sm">
                            <h5 className="font-bold text-slate-700 text-sm uppercase">Marketing</h5>
                            <p className="text-sm text-slate-500 mt-1">Consumer Behaviour, Digital Marketing, Sales & Distribution</p>
                          </div>
                          <div className="bg-white p-3 rounded border border-slate-100 shadow-sm">
                            <h5 className="font-bold text-slate-700 text-sm uppercase">Finance</h5>
                            <p className="text-sm text-slate-500 mt-1">Investment Analysis, Financial Markets, Security Analysis</p>
                          </div>
                          <div className="bg-white p-3 rounded border border-slate-100 shadow-sm">
                            <h5 className="font-bold text-slate-700 text-sm uppercase">Human Resource</h5>
                            <p className="text-sm text-slate-500 mt-1">Performance Management, Industrial Relations, Compensation</p>
                          </div>
                          <div className="bg-white p-3 rounded border border-slate-100 shadow-sm">
                            <h5 className="font-bold text-slate-700 text-sm uppercase">Operations</h5>
                            <p className="text-sm text-slate-500 mt-1">Supply Chain, Quality Management, Logistics</p>
                          </div>
                          <div className="bg-white p-3 rounded border border-slate-100 shadow-sm">
                            <h5 className="font-bold text-slate-700 text-sm uppercase">Information Technology</h5>
                            <p className="text-sm text-slate-500 mt-1">Business Analytics, E-Business, ERP</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Semester IV */}
                  <div className="bg-slate-50 rounded-xl p-6 border-t-4 border-violet-500 hover:shadow-md transition-shadow md:col-span-2">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">Semester IV</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="bg-white p-4 rounded shadow-sm text-center border border-slate-100 flex flex-col justify-center items-center h-24">
                        <span className="text-violet-600 font-bold mb-1">Strategic</span>
                        <span className="text-sm text-slate-600">Leadership</span>
                      </div>
                      <div className="bg-white p-4 rounded shadow-sm text-center border border-slate-100 flex flex-col justify-center items-center h-24">
                        <span className="text-violet-600 font-bold mb-1">Corporate</span>
                        <span className="text-sm text-slate-600">Governance</span>
                      </div>
                      <div className="bg-white p-4 rounded shadow-sm text-center border border-slate-100 flex flex-col justify-center items-center h-24">
                        <span className="text-violet-600 font-bold mb-1">Elective</span>
                        <span className="text-sm text-slate-600">Subjects</span>
                      </div>
                      <div className="bg-white p-4 rounded shadow-sm text-center border border-slate-100 flex flex-col justify-center items-center h-24">
                        <span className="text-violet-600 font-bold mb-1">Major Research</span>
                        <span className="text-sm text-slate-600">Project / Internship</span>
                      </div>
                    </div>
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

export default ManagementSyllabus;
