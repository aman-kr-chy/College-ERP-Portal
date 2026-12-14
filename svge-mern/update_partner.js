const fs = require("fs");
const path = "./frontend/src/components/Footer.jsx";
let content = fs.readFileSync(path, "utf8");

const oldDiv = `<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginTop: '1.5rem' }}>
                <h5 style={{ color: '#f97316', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', fontSize: '0.95rem', letterSpacing: '0.5px' }}>Channel Partner</h5>
                <a href="http://missioneducation.info/" target="_blank" rel="noopener noreferrer">
                  <img src="/info-removebg.webp" alt="Mission Education" style={{ maxWidth: '75px', borderRadius: '8px', transition: 'transform 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} loading="lazy" />
                </a>
              </div>`;

const newDiv = `<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginTop: '1.5rem' }}>
                <h5 style={{ color: '#f97316', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', fontSize: '0.95rem', letterSpacing: '0.5px' }}>Channel Partner</h5>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <a href="http://missioneducation.info/" target="_blank" rel="noopener noreferrer">
                    <img src="/info-removebg.webp" alt="Mission Education" style={{ maxWidth: '75px', borderRadius: '8px', transition: 'transform 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} loading="lazy" />
                  </a>
                  <img src="/svge-logo.png" alt="SVGE" style={{ maxWidth: '75px', maxHeight: '75px', objectFit: 'contain', borderRadius: '8px', transition: 'transform 0.3s ease', backgroundColor: '#fff', padding: '2px' }} onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'} loading="lazy" />
                </div>
              </div>`;

content = content.replace(oldDiv, newDiv);
fs.writeFileSync(path, content);
console.log("Updated channel partner layout!");

