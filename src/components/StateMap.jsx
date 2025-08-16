import React from 'react';
import { ComposableMap, Geographies, Geography, ZoomableGroup } from 'react-simple-maps';

const StateMap = ({ data, filters }) => {
  // Debug logging to see what data we're receiving
  console.log('StateMap received data:', data);
  console.log('StateMap received filters:', filters);
  
  // Handle empty or null data
  if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <div className="chart-card">
        <div className="chart-header">
          <h3>Ecommerce Revenue by State</h3>
        </div>
        <div className="chart-content">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px' }}>
            No data available
          </div>
        </div>
      </div>
    );
  }

  // Create a map of state names to revenue
  const stateRevenueMap = {};
  data.forEach(item => {
    stateRevenueMap[item.state] = item.revenue;
  });

  // Find min and max revenue for color scaling
  const revenues = data.map(item => item.revenue);
  const maxRevenue = Math.max(...revenues);
  const minRevenue = Math.min(...revenues);

  const getColor = (revenue) => {
    if (!revenue) return '#f3f4f6';
    const intensity = (revenue - minRevenue) / (maxRevenue - minRevenue);
    
    // Create a more vibrant gradient from light green to dark green
    const r = Math.floor(34 + intensity * 40);
    const g = Math.floor(197 - intensity * 60);
    const b = Math.floor(94 - intensity * 40);
    
    return `rgb(${r}, ${g}, ${b})`;
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Ecommerce Revenue by State</h3>
        {filters?.breakdownBy === 'state' && (
          <div className="active-indicator">Currently Viewing</div>
        )}
      </div>
      
      <div className="chart-content">
        <ComposableMap
          projection="geoAlbersUsa"
          projectionConfig={{
            scale: 1000
          }}
        >
          <ZoomableGroup>
            <Geographies geography="/us-states.json">
              {({ geographies }) =>
                geographies.map(geo => {
                  const stateName = geo.properties.name;
                  const revenue = stateRevenueMap[stateName];
                  
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={getColor(revenue)}
                      stroke="#ffffff"
                      strokeWidth={0.5}
                      style={{
                        default: { outline: 'none' },
                        hover: { outline: 'none', fill: '#22c55e' },
                        pressed: { outline: 'none' }
                      }}
                      title={`${stateName}: ${revenue ? formatCurrency(revenue) : 'No data'}`}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
        
        <div className="map-legend">
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#f3f4f6' }}></div>
            <span>No Data</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: 'rgb(34, 197, 94)' }}></div>
            <span>Low Revenue</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: 'rgb(22, 163, 74)' }}></div>
            <span>Medium Revenue</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: 'rgb(21, 128, 61)' }}></div>
            <span>High Revenue</span>
          </div>
        </div>
        
        <div className="map-footer">
          <small>© 2020 Mapbox © OpenStreetMap</small>
        </div>
      </div>
    </div>
  );
};

export default StateMap;
