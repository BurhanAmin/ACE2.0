import React from 'react';

const ProgressBar = ({ 
  progress, 
  total = 100, 
  showPercentage = true, 
  color = 'primary',
  size = 'medium',
  animated = false,
  className = '' 
}) => {
  const percentage = Math.min(Math.max((progress / total) * 100, 0), 100);

  const colorClasses = {
    primary: 'progress-primary',
    success: 'progress-success',
    warning: 'progress-warning',
    danger: 'progress-danger'
  };

  const sizeClasses = {
    small: 'progress-sm',
    medium: 'progress-md',
    large: 'progress-lg'
  };

  const progressClasses = [
    'progress-bar',
    colorClasses[color],
    sizeClasses[size],
    animated ? 'animated' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className="progress-container">
      <div className="progress-track">
        <div 
          className={progressClasses}
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin="0"
          aria-valuemax={total}
        >
          {showPercentage && (
            <span className="progress-text">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      </div>
      {showPercentage && (
        <div className="progress-label">
          {progress} / {total}
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
