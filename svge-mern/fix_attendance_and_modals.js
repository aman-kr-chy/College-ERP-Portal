const fs = require("fs");

// 1. Fix Attendance.jsx initial state
const attPath = "./frontend/src/pages/admin/Attendance.jsx";
let att = fs.readFileSync(attPath, "utf8");
att = att.replace(
  `course: 'B.Sc. Nursing',\n    semester: 'Semester 1',`,
  `course: 'B.Sc.Nursing',\n    semester: '1',`
);
fs.writeFileSync(attPath, att);

// 2. Fix AddStudentModal.jsx
const addPath = "./frontend/src/components/admin/AddStudentModal.jsx";
let add = fs.readFileSync(addPath, "utf8");
const oldAddSem = `<input type="text" name="semester" value={formData.semester} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} />`;
const newAddSem = `<select name="semester" required value={formData.semester} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }}>
                      <option value="">Select</option>
                      {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>{s}</option>)}
                    </select>`;
add = add.replace(oldAddSem, newAddSem);
fs.writeFileSync(addPath, add);

// 3. Fix EditStudentModal.jsx
const editPath = "./frontend/src/components/admin/EditStudentModal.jsx";
let edit = fs.readFileSync(editPath, "utf8");
const oldEditSem = `<input type="text" name="semester" value={formData.semester} onChange={handleChange} style={{ width: '100%', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', outline: 'none' }} />`;
edit = edit.replace(oldEditSem, newAddSem);
fs.writeFileSync(editPath, edit);

console.log("Fixed files!");

