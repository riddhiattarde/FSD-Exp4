import React, { useState } from 'react';
import './UserForm.css';

const UserForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', rollNo: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    // Requirement: Highlight empty block 
    if (!formData.name) newErrors.name = true;
    if (!formData.rollNo) newErrors.rollNo = true;
    
    // Requirement: Error message for wrong email format 
    const emailRegex = /\S+@\S+\.\S+/;
    if (!formData.email) {
      newErrors.email = "empty";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "format";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true); // Requirement: Display success message 
      setTimeout(() => setSubmitted(false), 5000); // Hide after 5 seconds
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div className="glass-container">
      <div className="form-card">
        <h2>Student Data Portal</h2>
        <p>Experiment 4: Interactive Frontend Design</p>
        
        {submitted && <div className="success-badge">Submission Successful! ✅</div>}
        
        <form onSubmit={handleSubmit} noValidate>
          <div className="input-group">
            <label>Full Name</label>
            <input 
              type="text" 
              className={errors.name ? "input-error" : ""}
              placeholder="e.g. Riddhi"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div className="input-group">
            <label>Roll Number</label>
            <input 
              type="text" 
              className={errors.rollNo ? "input-error" : ""}
              placeholder="e.g. 101"
              onChange={(e) => setFormData({...formData, rollNo: e.target.value})}
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              className={errors.email ? "input-error" : ""}
              placeholder="name@example.com"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
            {errors.email === "format" && <span className="error-hint">Invalid email format!</span>}
          </div>

          <button type="submit" className="submit-btn">SUBMIT DATA</button>
        </form>
      </div>
    </div>
  );
};

export default UserForm;