import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Scale, Users, FileText, Monitor, Download, FileCheck, MapPin, CheckCircle, UserCheck } from 'lucide-react';
import TopBar from '../components/TopBar';
import LogoHeader from '../components/LogoHeader';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './DRCCPage.css';

const drccAddresses = [
  { no: 1, manager: "Gajendra Kumar", district: "Drcc Araria", mobile: "7903233798", address: "Campus of Sadar Prakhand Karyalaya, Post Araria, Pincode: 854311" },
  { no: 2, manager: "Garima", district: "Drcc Arwal", mobile: "7739639697", address: "Pipra Bangla, Arwal, Post Shahpur, Pincode: 804401" },
  { no: 3, manager: "Sneha Kumari", district: "Drcc Aurangabad", mobile: "9939502331", address: "Next to Town Inter School, Shahpur, Old G.T.Road, Aurangabad, Pincode: 824101" },
  { no: 4, manager: "Rajnish Raj", district: "Drcc Banka", mobile: "9889175409", address: "Banka Samarhalaya Parisar, Dabutola, Banka, Pincode: 813102" },
  { no: 5, manager: "Babu Sarvjeet Akela", district: "Drcc Begusarai", mobile: "9852017757", address: "Sadar Prakhand Parisar, Begusarai, Pincode: 851218" },
  { no: 6, manager: "Ravi Ranjan Kumar", district: "Drcc Bhagalpur", mobile: "8709104442", address: "Government Polytechnic College, In front of Kanchangarh, Pincode: 812001" },
  { no: 7, manager: "Ravi Shankar Prasad", district: "Drcc Bhojpur", mobile: "9934070190", address: "Dhanpura, Opposite DAV school Ara, Pincode: 802301" },
  { no: 8, manager: "Sunita Singh", district: "Drcc Buxar", mobile: "8002655944", address: "ITI Campus, Ward Number 13, Pincode: 802101" },
  { no: 9, manager: "Vikas Kumar", district: "Drcc Darbhanga", mobile: "06272247018", address: "Kadirabad Bus Stand (Next to Government Polytechnic College), Post Lalbagh, Pincode: 846004" },
  { no: 10, manager: "Satyendra Kumar", district: "Drcc Gaya", mobile: "9955645336", address: "State Polytechnic, Gaya Bodhgaya Road, Kendui, Pincode: 824231" },
  { no: 11, manager: "-", district: "Drcc Gopalganj", mobile: "-", address: "Basdila, Near Panchayat Bhawan, Post: Gopalganj, Pincode: 841428" },
  { no: 12, manager: "Binay Shankar", district: "Drcc Jamui", mobile: "7261054576", address: "Dhadhaur, Sikandara, Post Itasagar" },
  { no: 13, manager: "Kavita Kumari", district: "Drcc Jehanabad", mobile: "9934679183", address: "Kako Road, Near Jehanabad bus stand, Pin-804408" },
  { no: 14, manager: "Md. Akhatar Ali", district: "Drcc Kaimur", mobile: "8002591927", address: "Gram Dumdum, Prakhand Bhabhua Kaimur, Pincode: 821101" },
  { no: 15, manager: "Amarjeet Kumar Vishwasi", district: "Drcc Katihar", mobile: "8864020100", address: "Sadar Prakhand Karyalaya, Mirchabadai, Katihar, Pincode: 854109" },
  { no: 16, manager: "Shyam Sundar Kumar", district: "Drcc Khagaria", mobile: "7903092321", address: "Jila Krishi Karyalaya Campus, Post Khagaria, Pincode: 851204" },
  { no: 17, manager: "Kumar Nitin", district: "Drcc Kishanganj", mobile: "7979847962", address: "Block Campus (Prakhand Parisar), Kishanganj, Pincode: 855108" },
  { no: 18, manager: "Sanjay Kumar", district: "Drcc Lakhisarai", mobile: "8210903244", address: "Near Mahisona Panchayat Bhawan, Lakhisarai, Pincode: 811315" },
  { no: 19, manager: "Shailesh Kumar Pandey", district: "Drcc Madhepura", mobile: "9955424051", address: "Behind Sadar Anchal Karyalaya Madhepura, Pincode: 852113" },
  { no: 20, manager: "Akhilesh Kumar Bharti", district: "Drcc Madhubani", mobile: "8407870135", address: "Mitholi, Post Madhubani, Pincode: 847211" },
  { no: 21, manager: "Sunira Prasad", district: "Drcc Munger", mobile: "9113305561", address: "Sujawalpur, Sadar Prakhand Parisar, Munger, Pincode: 811201" },
  { no: 22, manager: "Manoj Kumar Pradhaan", district: "Drcc Muzaffarpur", mobile: "6212212420", address: "Behind Nehru Stadium, Sikandarpur, Pincode: 842001" },
  { no: 23, manager: "Kalpana Kumari Prasad", district: "Drcc Nalanda", mobile: "7762892556", address: "Sipah More, Aadarsh Thana, Deep Nagar ke Pichhe, Deep Nagar, Biharsharif, Bihar-803101" },
  { no: 24, manager: "Sumedha Rani", district: "Drcc Nawada", mobile: "9308661190", address: "Near Budhaul Bus Stand, Budhaul, Post-Nawada, Pincode-805110" },
  { no: 25, manager: "Prem Prakesh Dewakar", district: "Drcc Pashchim Champaran", mobile: "9709449771", address: "Areraj Road, Bettiah, ITI Training Center, Near Jaiprakash Nagar, Pincode: 845438" },
  { no: 26, manager: "Kumari Poonam Pal", district: "Drcc Patna", mobile: "06122508008", address: "Chajjubag, In Front of Bihar State Cooperative Federation, Pincode: 800001" },
  { no: 27, manager: "Chandan Kumar", district: "Drcc Purbi Champaran", mobile: "9934633195", address: "Near Polytechnic College Motihari, Panchayat Lutaha, Post Motihari, Pincode: 845401" },
  { no: 28, manager: "Pankaj", district: "Drcc Purnia", mobile: "9471867656", address: "Fire Brigade Centre, Near Maranga, Post Purnia, Pincode: 854301" },
  { no: 29, manager: "Indu Chakrawarty", district: "Drcc Rohtas", mobile: "9508648676", address: "Mokar, Sasaram In Aara- Patna road Pin code- 821113" },
  { no: 30, manager: "Rajeev Ranjan", district: "Drcc Saharsa", mobile: "9341575199", address: "Next to Rajkiya Kanya Vidhyalaya, Pincode: 852201" },
  { no: 31, manager: "Sandhya Kumari", district: "Drcc Samastipur", mobile: "7631851992", address: "3 km from District Magistrate office, Sadar Prakhand, Near Samstipur, Samstipur Rosada Road, Pincode: 848101" },
  { no: 32, manager: "Leena Kumari", district: "Drcc Saran", mobile: "9939273911", address: "Ratanpura, Bidtolia Road, Chapra, Saran, Pincode: 841301" },
  { no: 33, manager: "Navin Bhaskar Choudhary", district: "Drcc Sheikhpura", mobile: "9123410614", address: "South of Navodaya Vidayala, Sheikhpura, Pincode: 811105" },
  { no: 34, manager: "Satish Kumar", district: "Drcc Sheohar", mobile: "8709373092", address: "Block Campus, Sheohar, Pincode: 843329" },
  { no: 35, manager: "Kushwaha Kumar Amalendu", district: "Drcc Sitamarhi", mobile: "9934900747", address: "ITI Campus, Shanti Nagar, Sitamarhi, Post Dumrah, Pincode: 843301" },
  { no: 36, manager: "Bhaskar", district: "Drcc Siwan", mobile: "9304565382", address: "Mahadeva J.B.R. Vidyalaya (Mahila Prashikshan Kendra), Siwan, Pincode: 841226" },
  { no: 37, manager: "Shailesh Kumar", district: "Drcc Supaul", mobile: "9798291295", address: "ITI Campus Supaul, Pincode: 847452" },
  { no: 38, manager: "Roshan Ara", district: "Drcc Vaishali", mobile: "9798255790", address: "Harvanshpur, Konhara Ghat, Gandhi Setu Main Road, Pincode: 844101" }
];

const requiredDocuments = [
  { doc: "Aadhaar Card", note: "Carry 2 photocopies" },
  { doc: "Class 10th Marksheet", note: "Original + 2 copies" },
  { doc: "Class 12th Marksheet", note: "Original + 2 copies" },
  { doc: "Caste Certificate (if any)", note: "Must be government-issued" },
  { doc: "Income Certificate", note: "Should not be older than 1 year" },
  { doc: "Domicile Certificate", note: "For Bihar/other state students" },
  { doc: "Passport-sized Photos", note: "At least 4 recent copies" }
];

const DRCCPage = () => {
  return (
    <>
      <TopBar />
      <LogoHeader />
      <Navbar />
      <div className="drcc-page-container fade-in">
      
      {/* Info Grid Section (Hero merged) */}
      <section className="container section-padding" style={{ paddingTop: '2rem' }}>
        <div className="drcc-info-grid">
          <div className="drcc-info-left fade-in">
            <h2>What is DRCC?</h2>
            <span className="drcc-fullname">(DRCC stands for <strong>District Registration-cum-Counselling Centre</strong>.)</span>
            <p>
              It's a government-authorized centre where students <strong>verify their documents and complete registration to be eligible for admission</strong> to colleges under state-level counselling.
            </p>
            <Link to="/contact-us" className="btn-primary" style={{ marginTop: '2rem', width: 'fit-content' }}>
              Talk to a Counsellor
            </Link>
          </div>
          
          <div className="drcc-features-right fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="drcc-feature-card">
              <Building2 className="drcc-f-icon" />
              <p>Government-approved centers across districts</p>
            </div>
            <div className="drcc-feature-card">
              <Scale className="drcc-f-icon" />
              <p>Ensures fair admission process</p>
            </div>
            <div className="drcc-feature-card">
              <Users className="drcc-f-icon" />
              <p>Needed for all categories: General, OBC, SC, ST, EWS</p>
            </div>
            <div className="drcc-feature-card">
              <FileText className="drcc-f-icon" />
              <p>Essential for applying through OFSS, Bihar Board, or State Counselling Portals</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Nischay Banner */}
      <section className="container section-padding" style={{ paddingTop: 0 }}>
        <div className="drcc-yojana-banner fade-in">
          <div className="drcc-yojana-logo">
            {/* Using a placeholder tree/logo for Bihar Sarkar */}
            <div className="bihar-logo-placeholder">
              <TreeIcon />
            </div>
            <span>बिहार सरकार</span>
          </div>
          
          <div className="drcc-yojana-text">
            <h3>विकसित बिहार के <span className="drcc-large-number">7</span> निश्चय</h3>
            <h2>“आर्थिक हल, युवाओं को बल”</h2>
            <p>के अन्तर्गत राज्य के युवाओं के लिए</p>
          </div>

          <div className="drcc-yojana-badges">
            <div className="yojana-badge">
              <div className="y-icon"><GraduationCapIcon /></div>
              <span>बिहार स्टूडेंट क्रेडिट<br/>कार्ड योजना</span>
            </div>
            <div className="yojana-badge">
              <div className="y-icon"><BriefcaseIcon /></div>
              <span>मुख्यमंत्री निश्चय स्वयं<br/>सहायता भत्ता योजना</span>
            </div>
            <div className="yojana-badge">
              <div className="y-icon"><BrainIcon /></div>
              <span>कुशल युवा कार्यक्रम</span>
            </div>
          </div>
        </div>
        
        <div className="drcc-yojana-english fade-in" style={{ animationDelay: '0.2s' }}>
          <p>
            Government Of Bihar 7 Nischay Yojana (Scheme) To Make Bihar Developed And Socially Reformed.<br/>
            Among The 7 Nischay First Nishay Is <strong>"Aarthik Hal, Yuvawo Ko Bal"</strong>.
          </p>
          <p className="explore-link">
            To explore more about "Aarthik hal, yuvawo ko bal" you can go to the <a href="https://www.7nishchay-yuvaupmission.bihar.gov.in/" target="_blank" rel="noopener noreferrer" className="official-link">official website</a>
          </p>
        </div>
      </section>

      {/* Schemes Cards */}
      <section className="container section-padding" style={{ paddingTop: 0 }}>
        <div className="drcc-section-header fade-in">
          <h2>Schemes Under <span>"Aarthik hal, yuvawo ko bal"</span></h2>
          <p>Here Are Some Schemes For Youngsters Of Bihar Under "Aarthik Hal, Yuvawo Ko Bal".</p>
        </div>
        
        <div className="drcc-schemes-grid">
          <div className="drcc-scheme-card scheme-kyp fade-in">
            <div className="scheme-overlay"></div>
            <h3>KYP – Kushal Yuva Program</h3>
          </div>
          <div className="drcc-scheme-card scheme-bhatta fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="scheme-overlay"></div>
            <h3>Mukhyamantri Nischay swaim<br/>sahayata bhatta Yojana.</h3>
          </div>
        </div>
      </section>

      {/* DRCC Address Table */}
      <section className="container section-padding" style={{ paddingTop: 0 }}>
        <div className="drcc-section-header fade-in">
          <h2>District Registrar-cum-Counseling Centers <span>(DRCC)</span> Address</h2>
        </div>
        
        <div className="table-container drcc-table-wrap fade-in" style={{ marginTop: '2rem' }}>
          <table className="data-table drcc-table">
            <thead>
              <tr>
                <th>SR. NO.</th>
                <th>MANAGER</th>
                <th>DISTRICT</th>
                <th>MOBILE</th>
                <th>ADDRESS OF DRCC</th>
              </tr>
            </thead>
            <tbody>
              {drccAddresses.map((row) => (
                <tr key={row.no}>
                  <td style={{ textAlign: 'center' }}>{row.no}</td>
                  <td>{row.manager}</td>
                  <td>{row.district}</td>
                  <td>
                    {row.mobile !== '-' ? (
                      <a 
                        href={`tel:${row.mobile}`} 
                        style={{ 
                          color: '#2563eb', 
                          fontWeight: '600', 
                          textDecoration: 'none',
                          padding: '0.25rem 0.5rem',
                          backgroundColor: '#eff6ff',
                          borderRadius: '0.25rem',
                          display: 'inline-block',
                          transition: 'background-color 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#dbeafe'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#eff6ff'}
                      >
                        {row.mobile}
                      </a>
                    ) : '-'}
                  </td>
                  <td>{row.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Step by Step Process */}
      <section className="container section-padding" style={{ marginBottom: '4rem' }}>
        <div className="drcc-section-header fade-in">
          <h2>Step-by-Step Process for DRCC</h2>
        </div>
        
        <div className="drcc-flowchart">
          {/* Top Row */}
          <div className="flow-row">
            <div className="flow-step fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="flow-icon-wrapper">
                <div className="flow-icon"><Monitor size={28} /></div>
              </div>
              <div className="flow-content">
                <h4>Online Registration</h4>
                <p>Create an account on the official state counselling website.</p>
              </div>
              <div className="flow-arrow arrow-right">➔</div>
            </div>
            
            <div className="flow-step fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="flow-icon-wrapper">
                <div className="flow-icon"><Download size={28} /></div>
              </div>
              <div className="flow-content">
                <h4>Download DRCC Slip</h4>
                <p>After registration, download the DRCC verification slip (PDF).</p>
              </div>
              <div className="flow-arrow arrow-right">➔</div>
            </div>
            
            <div className="flow-step fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="flow-icon-wrapper">
                <div className="flow-icon"><FileText size={28} /></div>
              </div>
              <div className="flow-content">
                <h4>Document Preparation</h4>
                <p>Collect all necessary original + photocopies of documents.</p>
              </div>
              <div className="flow-arrow arrow-down">➔</div>
            </div>
          </div>
          
          {/* Bottom Row (Reversed logic visually using CSS) */}
          <div className="flow-row row-reverse">
            <div className="flow-step fade-in" style={{ animationDelay: '0.6s' }}>
              <div className="flow-icon-wrapper">
                <div className="flow-icon"><UserCheck size={28} /></div>
              </div>
              <div className="flow-content">
                <h4>Get Application ID</h4>
                <p>Once verified, receive your official ID for college counselling.</p>
              </div>
            </div>

            <div className="flow-step fade-in" style={{ animationDelay: '0.5s' }}>
              <div className="flow-arrow arrow-left">➔</div>
              <div className="flow-icon-wrapper">
                <div className="flow-icon"><CheckCircle size={28} /></div>
              </div>
              <div className="flow-content">
                <h4>Document Verification</h4>
                <p>DRCC officials will verify and upload your documents.</p>
              </div>
            </div>
            
            <div className="flow-step fade-in" style={{ animationDelay: '0.4s' }}>
              <div className="flow-arrow arrow-left">➔</div>
              <div className="flow-icon-wrapper">
                <div className="flow-icon"><MapPin size={28} /></div>
              </div>
              <div className="flow-content">
                <h4>Visit Nearest DRCC</h4>
                <p>Go to your allocated DRCC centre with your documents.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="container section-padding" style={{ paddingTop: 0, marginBottom: '4rem' }}>
        <div className="drcc-section-header fade-in">
          <h2>Required Documents</h2>
        </div>
        
        <div className="drcc-docs-table-wrap fade-in" style={{ marginTop: '2rem' }}>
          <table className="data-table drcc-docs-table">
            <thead>
              <tr>
                <th>Document</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {requiredDocuments.map((item, idx) => (
                <tr key={idx}>
                  <td className="doc-name">{item.doc}</td>
                  <td className="doc-note">{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
      <Footer />
    </>
  );
};

// Mini Icons for the custom design blocks
const BookOpenIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
  </svg>
);

const TreeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22v-8"/><path d="m8 18 4-4 4 4"/><path d="M12 14V6"/><path d="m8 10 4-4 4 4"/><path d="M12 6V2"/>
  </svg>
);

const GraduationCapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
  </svg>
);

const BrainIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
  </svg>
);

export default DRCCPage;
