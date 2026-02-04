import React from 'react';

/**
 * Renders human readable date
 */
function DisplayDate() {
  const today = new Date().toLocaleDateString();
  return (
    <p>{today}</p>
  );
}

export default DisplayDate;
