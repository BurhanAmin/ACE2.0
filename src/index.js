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
      title: 'Travel Information',
      description: 'Find flights, trains, and buses with real-time information from Yatra and IRCTC',
      icon: <i className="fas fa-plane"></i>,
      link: 'travel.html'
    },
    {
      title: 'Local Business',
      description: 'Discover and support local businesses in your area with detailed information',
      icon: <i className="fas fa-store"></i>,
      link: 'local-business.html'
    },
    {
      title: 'News & Updates',
      description: 'Stay updated with latest government policies and announcements',
      icon: <i className="fas fa-newspaper"></i>,
      link: 'news.html'
    }
  ];

  const trafficAlerts = [
    {
      id: 1,
      type: 'warning',
      message: 'Heavy traffic on Highway 101 due to construction work. Expect 30-minute delays.',
      time: '2 hours ago',
      location: 'Highway 101, Downtown'
    },
    {
      id: 2,
      type: 'info',
      message: 'New traffic light installed at Main Street intersection. Please drive carefully.',
      time: '4 hours ago',
      location: 'Main Street & 5th Avenue'
    },
    {
      id: 3,
      type: 'alert',
      message: 'Road closure on Oak Street for emergency repairs. Use alternate routes.',
      time: '6 hours ago',
      location: 'Oak Street, City Center'
    }
  ];

  return (
    <div className="react-home-page">
      {/* Traffic Alerts Section */}
      <div className="traffic-alerts">
        <div className="container">
          <h2>Traffic Alerts</h2>
          <div className="alerts-container">
            {trafficAlerts.map(alert => (
              <div key={alert.id} className={`alert alert-${alert.type}`}>
                <div className="alert-icon">
                  <i className={`fas fa-${alert.type === 'warning' ? 'exclamation-triangle' : 
                    alert.type === 'alert' ? 'exclamation-circle' : 'info-circle'}`}></i>
                </div>
                <div className="alert-content">
                  <p className="alert-message">{alert.message}</p>
                  <div className="alert-meta">
                    <span className="alert-location">
                      <i className="fas fa-map-marker-alt"></i> {alert.location}
                    </span>
                    <span className="alert-time">
                      <i className="fas fa-clock"></i> {alert.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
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
                     service.title === 'Travel Information' ? 'Search Travel' :
                     service.title === 'Local Business' ? 'Find Business' :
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
