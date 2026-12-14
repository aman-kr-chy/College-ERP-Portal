import React from 'react';
import { UserPlus, Search, FileText, CheckCircle, GraduationCap } from 'lucide-react';
import './Steps.css';

const stepsData = [
  { id: 1, title: 'Counseling', desc: 'Get expert advice on career choice.', icon: <Search size={28} /> },
  { id: 2, title: 'Application', desc: 'Submit your details & documents.', icon: <FileText size={28} /> },
  { id: 3, title: 'Selection', desc: 'Choose the right college & course.', icon: <CheckCircle size={28} /> },
  { id: 4, title: 'Admission', desc: 'Complete the admission process.', icon: <UserPlus size={28} /> },
  { id: 5, title: 'Enrollment', desc: 'Start your academic journey.', icon: <GraduationCap size={28} /> }
];

const Steps = () => {
  return (
    <section className="steps-section section-padding">
      <div className="container">
        <h2 className="section-title">How It Works</h2>
        <div className="steps-container">
          {stepsData.map((step, index) => (
            <div key={step.id} className="step-wrapper">
              <div className="step-item">
                <div className="step-icon">
                  {step.icon}
                  <div className="step-number">{step.id}</div>
                </div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
              {index < stepsData.length - 1 && (
                <div className="step-connector"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;
