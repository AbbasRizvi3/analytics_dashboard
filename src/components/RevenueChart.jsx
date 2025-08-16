import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const RevenueChart = ({ data, filters }) => {
  // Debug logging to see what data we're receiving
  console.log('RevenueChart received data:', data);
  console.log('RevenueChart received filters:', filters);
  
  const [kpi1, setKpi1] = useState('Ecommerce Revenue');
  const [kpi2, setKpi2] = useState('Ecommerce Conversion Rate');
  const [breakdown, setBreakdown] = useState('Weekly');

  // Update breakdown when filters change
  React.useEffect(() => {
    if (filters?.breakdownBy === 'time') {
      setBreakdown('Weekly');
    }
  }, [filters?.breakdownBy]);

  // Handle empty or null data
  if (!data || !Array.isArray(data) || data.length === 0) {
    return (
      <div className="chart-card">
        <div className="chart-header">
          <h3>Ecommerce Revenue and Ecommerce Conversion Rate Over Time</h3>
        </div>
        <div className="chart-container">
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
    return `${(value * 100).toFixed(2)}%`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{formatDate(label)}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.name === 'Ecommerce Revenue' 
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
    date: item.date,
    'Ecommerce Revenue': item.revenue,
    'Ecommerce Conversion Rate': item.conversionRate
  }));

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h3>Ecommerce Revenue and Ecommerce Conversion Rate Over Time</h3>
        <div className="chart-controls">
          <div className="control-group">
            <label>KPI1</label>
            <select value={kpi1} onChange={(e) => setKpi1(e.target.value)}>
              <option value="Ecommerce Revenue">Ecommerce Revenue</option>
              <option value="Ecommerce Conversion Rate">Ecommerce Conversion Rate</option>
            </select>
          </div>
          <div className="control-group">
            <label>KPI2</label>
            <select value={kpi2} onChange={(e) => setKpi2(e.target.value)}>
              <option value="Ecommerce Revenue">Ecommerce Revenue</option>
              <option value="Ecommerce Conversion Rate">Ecommerce Conversion Rate</option>
            </select>
          </div>
          <div className="control-group">
            <label>Date Breakdown</label>
            <select value={breakdown} onChange={(e) => setBreakdown(e.target.value)}>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
          </div>
        </div>
      </div>
      
      <div className="chart-content">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tickFormatter={formatDate}
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              yAxisId="left"
              tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              yAxisId="right" 
              orientation="right"
              tickFormatter={(value) => value.toFixed(2)}
              tick={{ fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="Ecommerce Revenue" 
              stroke="#1e40af" 
              strokeWidth={2}
              dot={{ fill: '#1e40af', strokeWidth: 2, r: 4 }}
              animationDuration={1000}
              animationBegin={0}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="Ecommerce Conversion Rate" 
              stroke="#f97316" 
              strokeWidth={2}
              dot={{ fill: '#f97316', strokeWidth: 2, r: 4 }}
              animationDuration={1000}
              animationBegin={200}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;
