import React, { useState } from 'react';
import './App.css';
import Map from './Map';
import ProvinceCountsChart from './ProvinceCountsChart';

const App: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');

  return (
    <div className="App">
      <h1>RFAE</h1>
      <h2>Recreational Facility Access & Equity</h2>
      <p>Across Canada, access to recreational facilities and sports varies severely by region. Some communities enjoy 
        an abundance of arenas and gyms, while others have none within driving distance. Without a clear visualization, 
        policymakers struggle to prioritize funding to fill the gaps. rfae provides an easy to use, map driven platform 
        that makes inequities stand out. For policymakers - to justify infrastructure funding decisions. For community 
        - to advocate for local facility investment. For researchers - to analyze the relationship between geography and 
        community wellbeing in terms of activity and facilities. By turning complex national datasets into simple visuals, 
        our brand supports data-driven equity in public recreation and sports planning.
        </p>
      <div className="map-container">
        <Map filter={filter} setFilter={setFilter} />
      </div>
      <ProvinceCountsChart filter={filter} />
    </div>
  );
};

export default App;
