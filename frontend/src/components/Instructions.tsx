import React, { useEffect, useState } from 'react';

const Instructions: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  // on page load
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div style={overlayStyle}>
      <div style={popupStyle}>
        <h2>YATDL Instructions</h2>
        <p>To add a note, enter your note in the <br></br>
        text box and click "Add Note". <br></br>
        To change a due date, enter a new date (yyyy-mm-dd) and hit enter to save. <br></br>
        Previously added notes can be found under "All Notes".</p>
        <button onClick={handleClose} style={buttonStyle}>
          Close
        </button>
      </div>
    </div>
  );
};

// styles
const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  backgroundColor: 'rgba(0,0,0,0.2)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 50,
};

const popupStyle: React.CSSProperties = {
  backgroundColor: 'white',
  padding: '20px',
  textAlign: 'center',
  maxWidth: '400px',
  boxShadow: '0px 0px 10px rgba(0,0,0,0.3)',
};

const buttonStyle: React.CSSProperties = {
  marginTop: '15px',
  padding: '10px 20px',
  border: 'none',
  backgroundColor: '#4a848f',
  color: 'white',
};

export default Instructions;
