import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import Button from '../components/Button';
import FormInput from '../components/FormInput';
import Modal from '../components/Modal';
import Notification from '../components/Notification';
import ProgressBar from '../components/ProgressBar';
import Card from '../components/Card';

const ComplaintsPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    aadhar: '',
    address: '',
    complaintType: '',
    department: '',
    location: '',
    description: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [notificationType, setNotificationType] = useState('info');
  const [progress, setProgress] = useState(0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.mobile.trim()) newErrors.mobile = 'Mobile number is required';
    else if (!/^\d{10}$/.test(formData.mobile)) newErrors.mobile = 'Mobile number must be 10 digits';
    
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    if (formData.aadhar && !/^\d{12}$/.test(formData.aadhar)) {
      newErrors.aadhar = 'Aadhar number must be 12 digits';
    }
    
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.complaintType) newErrors.complaintType = 'Complaint type is required';
    if (!formData.department) newErrors.department = 'Department is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setNotificationMessage('Please fix the errors in the form');
      setNotificationType('error');
      setShowNotification(true);
      return;
    }

    setIsSubmitting(true);
    setProgress(0);

    // Simulate form submission with progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setIsSubmitting(false);
          setShowModal(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setFormData({
      fullName: '',
      mobile: '',
      email: '',
      aadhar: '',
      address: '',
      complaintType: '',
      department: '',
      location: '',
      description: ''
    });
    setProgress(0);
  };

  const complaintTypes = [
    'Service Delivery Issues',
    'Infrastructure Problems',
    'Corruption/Malpractice',
    'RTI Related',
    'Women Safety',
    'Environmental Issues',
    'Other'
  ];

  const departments = [
    'Ministry of Home Affairs',
    'Ministry of Finance',
    'Ministry of Health',
    'Ministry of Education',
    'Ministry of Transport',
    'Ministry of Environment',
    'State Government',
    'Local Body'
  ];

  return (
    <div className="react-complaints-page">
      <div className="container">
        <h2>Citizen Complaints & Grievances</h2>
        
        {/* Info Cards */}
        <div className="complaint-info">
          <Card
            title="CPGRAMS Portal"
            subtitle="Centralized Public Grievance Redress and Monitoring System"
            icon={<i className="fas fa-exclamation-triangle"></i>}
            footer={
              <Button variant="outline" onClick={() => window.open('https://pgportal.gov.in', '_blank')}>
                Visit CPGRAMS
              </Button>
            }
          />
          <Card
            title="RTI Complaints"
            subtitle="Central Information Commission (CIC)"
            icon={<i className="fas fa-gavel"></i>}
            footer={
              <Button variant="outline" onClick={() => window.open('https://cic.gov.in', '_blank')}>
                Visit CIC
              </Button>
            }
          />
          <Card
            title="Lokayukta"
            subtitle="State-specific anti-corruption body"
            icon={<i className="fas fa-shield-alt"></i>}
            footer={
              <Button variant="outline" onClick={() => window.open('https://lokayukta.maharashtra.gov.in', '_blank')}>
                Visit Lokayukta
              </Button>
            }
          />
        </div>

        {/* Progress Bar for Form Submission */}
        {isSubmitting && (
          <div className="submission-progress">
            <h3>Submitting your complaint...</h3>
            <ProgressBar 
              progress={progress} 
              total={100} 
              color="primary" 
              animated={true}
            />
          </div>
        )}

        {/* Complaint Form */}
        <div className="form-container">
          <form onSubmit={handleSubmit} className="complaint-form">
            <div className="form-section">
              <h4>Personal Information</h4>
              <div className="form-row">
                <FormInput
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  required
                  error={errors.fullName}
                />
                <FormInput
                  label="Mobile Number"
                  name="mobile"
                  type="tel"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  placeholder="10-digit mobile number"
                  required
                  error={errors.mobile}
                />
              </div>
              
              <div className="form-row">
                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Your email address"
                  required
                  error={errors.email}
                />
                <FormInput
                  label="Aadhar Number"
                  name="aadhar"
                  value={formData.aadhar}
                  onChange={handleInputChange}
                  placeholder="12-digit Aadhar number"
                  error={errors.aadhar}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="address">Complete Address *</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter your complete address"
                  required
                  rows="3"
                  className={`form-input ${errors.address ? 'error' : ''}`}
                />
                {errors.address && <div className="field-message error">{errors.address}</div>}
              </div>
            </div>
            
            <div className="form-section">
              <h4>Complaint Details</h4>
              <div className="form-group">
                <label htmlFor="complaintType">Type of Grievance *</label>
                <select
                  id="complaintType"
                  name="complaintType"
                  value={formData.complaintType}
                  onChange={handleInputChange}
                  required
                  className={`form-input ${errors.complaintType ? 'error' : ''}`}
                >
                  <option value="">Select grievance type</option>
                  {complaintTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                {errors.complaintType && <div className="field-message error">{errors.complaintType}</div>}
              </div>
              
              <div className="form-group">
                <label htmlFor="department">Concerned Department *</label>
                <select
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  required
                  className={`form-input ${errors.department ? 'error' : ''}`}
                >
                  <option value="">Select department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
                {errors.department && <div className="field-message error">{errors.department}</div>}
              </div>
              
              <FormInput
                label="Location of Issue"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="Enter specific location where issue occurred"
                required
                error={errors.location}
              />
              
              <div className="form-group">
                <label htmlFor="description">Detailed Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your grievance in detail..."
                  required
                  rows="5"
                  className={`form-input ${errors.description ? 'error' : ''}`}
                />
                {errors.description && <div className="field-message error">{errors.description}</div>}
              </div>
            </div>
            
            <div className="form-actions">
              <Button 
                type="button" 
                variant="secondary"
                onClick={() => {
                  setNotificationMessage('Draft saved successfully!');
                  setNotificationType('success');
                  setShowNotification(true);
                }}
              >
                Save as Draft
              </Button>
              <Button 
                type="submit" 
                variant="primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Grievance'}
              </Button>
            </div>
          </form>
        </div>

        {/* Success Modal */}
        <Modal
          isOpen={showModal}
          onClose={handleModalClose}
          title="Complaint Submitted Successfully!"
          size="medium"
        >
          <div className="success-content">
            <i className="fas fa-check-circle success-icon"></i>
            <p>Your complaint has been submitted successfully.</p>
            <p><strong>Tracking ID:</strong> CPG{Date.now().toString().slice(-8)}</p>
            <p>You will receive updates via SMS and email.</p>
            <Button variant="primary" onClick={handleModalClose}>
              Close
            </Button>
          </div>
        </Modal>

        {/* Notification */}
        {showNotification && (
          <Notification
            message={notificationMessage}
            type={notificationType}
            onClose={() => setShowNotification(false)}
            duration={5000}
          />
        )}
      </div>
    </div>
  );
};

// Initialize React component
const container = document.getElementById('react-complaints');
if (container) {
  const root = ReactDOM.createRoot(container);
  root.render(<ComplaintsPage />);
}
