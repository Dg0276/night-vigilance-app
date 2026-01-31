import { useState, useEffect } from 'react';

const Alert = ({ type, message, onClose, autoClose = true }) => {
    const [visible, setVisible] = useState(true);
    const [exiting, setExiting] = useState(false);

    useEffect(() => {
        if (autoClose && type === 'success') {
            const timer = setTimeout(() => {
                handleClose();
            }, 4000);
            return () => clearTimeout(timer);
        }
    }, [autoClose, type]);

    const handleClose = () => {
        setExiting(true);
        setTimeout(() => {
            setVisible(false);
            if (onClose) onClose();
        }, 300);
    };

    if (!visible) return null;

    const styles = {
        success: {
            gradient: 'linear-gradient(135deg, rgba(17, 153, 142, 0.1) 0%, rgba(56, 239, 125, 0.1) 100%)',
            border: '#11998e',
            icon: '✓',
            color: '#059669'
        },
        error: {
            gradient: 'linear-gradient(135deg, rgba(235, 51, 73, 0.1) 0%, rgba(244, 92, 67, 0.1) 100%)',
            border: '#eb3349',
            icon: '✕',
            color: '#dc2626'
        },
        warning: {
            gradient: 'linear-gradient(135deg, rgba(247, 151, 30, 0.1) 0%, rgba(255, 210, 0, 0.1) 100%)',
            border: '#f7971e',
            icon: '⚠',
            color: '#d97706'
        },
        info: {
            gradient: 'linear-gradient(135deg, rgba(79, 172, 254, 0.1) 0%, rgba(0, 242, 254, 0.1) 100%)',
            border: '#4facfe',
            icon: 'ℹ',
            color: '#0284c7'
        }
    };

    const style = styles[type] || styles.info;

    return (
        <div
            className={`alert mb-4 d-flex align-items-start gap-3 ${exiting ? 'fade-out' : 'fade-in'}`}
            role="alert"
            style={{
                background: style.gradient,
                borderLeft: `4px solid ${style.border}`,
                borderRadius: '12px',
                padding: '1rem 1.25rem',
                boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                animation: exiting ? 'fadeOut 0.3s ease-out forwards' : 'fadeInUp 0.4s ease-out'
            }}
        >
            <span
                className="d-flex align-items-center justify-content-center flex-shrink-0"
                style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '8px',
                    background: style.border,
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '0.9rem'
                }}
            >
                {style.icon}
            </span>
            <div className="flex-grow-1" style={{ color: style.color, fontWeight: 500 }}>
                {message}
            </div>
            {onClose && (
                <button
                    type="button"
                    className="btn-close"
                    onClick={handleClose}
                    aria-label="Close"
                    style={{
                        opacity: 0.5,
                        transition: 'opacity 0.2s ease'
                    }}
                    onMouseOver={(e) => e.target.style.opacity = 1}
                    onMouseOut={(e) => e.target.style.opacity = 0.5}
                />
            )}
            <style>
                {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes fadeOut {
            from {
              opacity: 1;
              transform: translateY(0);
            }
            to {
              opacity: 0;
              transform: translateY(-10px);
            }
          }
        `}
            </style>
        </div>
    );
};

export default Alert;
