import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import './Admin.css';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(location.state?.defaultTab || 'Admin');

  useEffect(() => {
    if (location.state?.defaultTab) {
      setActiveTab(location.state.defaultTab);
    }
  }, [location.state]);
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // We now allow all tabs to attempt login

    try {
      setLoading(true);
      const requestedRole = activeTab.toLowerCase();
      const apiRole = requestedRole === 'management' ? 'staff' : requestedRole;
      const trimmedEmail = email.trim();
      const trimmedPassword = password.trim();
      const res = await api.post('/auth/login', { email: trimmedEmail, password: trimmedPassword, role: apiRole });
      
      const userRole = res.data.user.role;
      
      // Enforce tab-role matching
      const expectedTab = userRole === 'staff' ? 'Management' : userRole.charAt(0).toUpperCase() + userRole.slice(1);
      if (activeTab.toLowerCase() !== expectedTab.toLowerCase()) {
        toast.error(`Invalid login. Please use the ${expectedTab} tab.`);
        setLoading(false);
        return;
      }
      
      login(res.data.token, res.data.user);
      toast.success('Login successful');
      
      if (userRole === 'student') {
        navigate('/student/dashboard');
      } else if (userRole === 'staff') {
        navigate('/staff/dashboard');
      } else {
        navigate('/admin/dashboard');
      }
      
    } catch (error) {
      toast.error(error.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-container">
        
        {/* Left Side: Form */}
        <div className="login-form-side">
          <Link to="/" className="back-to-home">
            <ArrowLeft size={16} /> Go To Home
          </Link>

          <div className="login-brand">
            <img src="/logo.jpg" alt="BIHMS Logo" className="login-logo-img" style={{ borderRadius: '50%' }} />
          </div>

          <h1 className="login-title">Login</h1>

          <div className="login-tabs">
            {['Admin', 'Management', 'Student'].map((tab) => (
              <button 
                key={tab}
                type="button"
                className={`login-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <p className="login-welcome">Welcome Back, Please login to your account</p>

          <form onSubmit={handleSubmit} className="login-form-wrapper">
            <div className="input-group">
              <input 
                type="text" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
                placeholder="User Name / Email"
              />
            </div>
            
            <div className="input-group password-group">
              <input 
                type={showPassword ? "text" : "password"} 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                placeholder="Password"
              />
              <button 
                type="button" 
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <div className="remember-me">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember Me</label>
            </div>

            <button type="submit" className="btn-primary submit-btn" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>

        {/* Right Side: Illustration */}
        <div className="login-illustration-side">
          <img src="/login-illustration.webp" alt="Login Illustration" className="illustration-img" />
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
