import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import Button from './components/Button';
import Card from './components/Card';
import Notification from './components/Notification';

// Home page React components
const HomePage = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');

  const handleServiceClick = (serviceName) => {
    setNotificationMessage(`Redirecting to ${serviceName}...`);
    setShowNotification(true);
  };

  const services = [
    {
      title: 'Citizen Complaints',
      description: 'File grievances through CPGRAMS, RTI complaints, and Lokayukta services',
      icon: <i className="fas fa-exclamation-triangle"></i>,
      link: 'complaints.html'
    },
    {
      title: 'Appointments',
      description: 'Book appointments for passport services, driving license, and other government services',
      icon: <i className="fas fa-calendar-check"></i>,
      link: 'appointments.html'
    },
    {
      title: 'Document Services',
      description: 'Apply for Aadhar updates, PAN card, and other essential documents',
      icon: <i className="fas fa-file-alt"></i>,
      link: 'documents.html'
    },
    {
      title: 'Utility Payments',
      description: 'Pay electricity, water, gas bills and other utility payments online',
      icon: <i className="fas fa-credit-card"></i>,
      link: 'payments.html'
    },
    {
      title: 'News & Updates',
      description: 'Stay updated with latest government policies and announcements',
      icon: <i className="fas fa-newspaper"></i>,
      link: 'news.html'
    }
  ];

  return (
    <div className="react-home-page">
      {/* Enhanced Service Cards */}
      <div className="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <Card
                key={index}
                title={service.title}
                subtitle={service.description}
                icon={service.icon}
                hoverable={true}
                onClick={() => handleServiceClick(service.title)}
                className="service-card"
                footer={
                  <Button 
                    variant="outline" 
                    onClick={() => window.location.href = service.link}
                  >
                    {service.title === 'Citizen Complaints' ? 'File Complaint' :
                     service.title === 'Appointments' ? 'Book Now' :
                     service.title === 'Document Services' ? 'Request Document' :
                     service.title === 'Utility Payments' ? 'Make Payment' :
                     'Read News'}
                  </Button>
                }
              />
            ))}
          </div>
        </div>
      </div>

      {/* Notification */}
      {showNotification && (
        <Notification
          message={notificationMessage}
          type="info"
          onClose={() => setShowNotification(false)}
          duration={3000}
        />
      )}
    </div>
  );
};

// Initialize React components
const homeContainer = document.getElementById('react-home');
if (homeContainer) {
  const root = ReactDOM.createRoot(homeContainer);
  root.render(<HomePage />);
}
