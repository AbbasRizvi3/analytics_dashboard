import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Monitor, Smartphone, Tablet } from 'lucide-react';

const DeviceChart = ({ data, filters }) => {
  // Handle empty or null data
  if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <div className="chart-card">
        <div className="chart-header">
          <h3>Ecommerce Revenue and Ecommerce Conversion Rate by Device</h3>
        </div>
        <div className="chart-content">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px' }}>
            No data available
          </div>
        </div>
      </div>
    );
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatPercentage = (value) => {
    return `${value.toFixed(2)}%`;
  };

  const getDeviceIcon = (device) => {
    switch (device.toLowerCase()) {
      case 'desktop':
        return <Monitor size={16} />;
      case 'mobile':
        return <Smartphone size={16} />;
      case 'tablet':
        return <Tablet size={16} />;
      default:
        return <Monitor size={16} />;
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name === 'revenue' ? 'Ecommerce Revenue' : 'Ecommerce Conversion Rate'}: {entry.name === 'revenue' 
                ? formatCurrency(entry.value) 
                : formatPercentage(entry.value)
              }
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const chartData = data.map(item => ({
    name: item.device,
    revenue: Number(item.revenue),
    conversionRate: Number(item.conversionRate)
  }));

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Ecommerce Revenue and Conversion Rate by Device</h3>
        {filters?.breakdownBy === 'device' && (
          <div className="active-indicator">Currently Viewing</div>
        )}
      </div>
      
      <div className="chart-content">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart 
            data={chartData} 
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="name"
              tick={({ x, y, payload }) => (
                <g transform={`translate(${x},${y})`}>
                  <text x={0} y={0} dy={4} textAnchor="middle" fill="#666" fontSize={12}>
                    {getDeviceIcon(payload.value)}
                  </text>
                  <text x={0} y={20} textAnchor="middle" fill="#666" fontSize={12}>
                    {payload.value}
                  </text>
                </g>
              )}
            />
            <YAxis 
              tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
              tick={{ fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              formatter={(value) => value === 'revenue' ? 'Ecommerce Revenue' : 'Ecommerce Conversion Rate'}
            />
            <Bar 
              dataKey="revenue" 
              fill="#059669" 
              radius={[0, 4, 4, 0]}
              animationDuration={1000}
              animationBegin={0}
            />
            <Bar 
              dataKey="conversionRate" 
              fill="#fbbf24" 
              radius={[0, 4, 4, 0]}
              animationDuration={1000}
              animationBegin={200}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DeviceChart;
