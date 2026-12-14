const fs = require("fs");
const path = "./frontend/src/pages/admin/Admissions.jsx";
let content = fs.readFileSync(path, "utf8");

const oldMethods = `  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await api.delete(\`/applications/\${id}\`);
        toast.success('Application deleted');
        fetchApplications();
      } catch (error) {
        toast.error('Failed to delete application');
      }
    }
  };`;

const newMethods = `  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this application?')) {
      try {
        await api.delete(\`/applications/\${id}\`);
        toast.success('Application deleted');
        fetchApplications();
      } catch (error) {
        toast.error('Failed to delete application');
      }
    }
  };

  const handleStatusChange = async (id, currentStatus) => {
    const newStatus = currentStatus === 'pending' ? 'successfully' : 'pending';
    if (window.confirm(\`Are you sure you want to mark this application as \${newStatus}?\`)) {
      try {
        await api.put(\`/applications/\${id}/status\`, { status: newStatus });
        toast.success(\`Application marked as \${newStatus}\`);
        fetchApplications();
      } catch (error) {
        toast.error('Failed to update status');
      }
    }
  };`;

const oldUI = `                    <td>
                      <span className={\`status-badge status-\${app.status}\`}>
                        {app.status}
                      </span>
                    </td>`;

const newUI = `                    <td>
                      <button 
                        onClick={() => handleStatusChange(app._id, app.status)}
                        className={\`status-badge status-\${app.status}\`}
                        style={{ border: 'none', cursor: 'pointer' }}
                        title="Click to toggle status"
                      >
                        {app.status.toUpperCase()}
                      </button>
                    </td>`;

content = content.replace(oldMethods, newMethods);
content = content.replace(oldUI, newUI);
fs.writeFileSync(path, content);
console.log("Admissions updated!");

