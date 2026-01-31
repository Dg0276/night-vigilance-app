const Loader = ({ message = 'Loading...' }) => {
    return (
        <div className="d-flex flex-column justify-content-center align-items-center"
            style={{ minHeight: '60vh' }}>
            <div className="position-relative" style={{ width: '80px', height: '80px' }}>
                {/* Outer ring */}
                <div
                    className="position-absolute w-100 h-100"
                    style={{
                        border: '4px solid rgba(102, 126, 234, 0.1)',
                        borderRadius: '50%'
                    }}
                />
                {/* Spinning gradient ring */}
                <div
                    className="position-absolute w-100 h-100"
                    style={{
                        border: '4px solid transparent',
                        borderTopColor: '#667eea',
                        borderRightColor: '#764ba2',
                        borderRadius: '50%',
                        animation: 'spin 1s linear infinite'
                    }}
                />
                {/* Inner icon */}
                <div
                    className="position-absolute w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{ animation: 'pulse 2s ease-in-out infinite' }}
                >
                    <span style={{ fontSize: '1.5rem' }}>🛡️</span>
                </div>
            </div>
            <p className="mt-4 mb-0" style={{
                color: '#667eea',
                fontWeight: 600,
                fontSize: '1.1rem'
            }}>
                {message}
            </p>
            <style>
                {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }
        `}
            </style>
        </div>
    );
};

export default Loader;
