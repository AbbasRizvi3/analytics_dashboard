import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users, Repeat, ShoppingCart, Percent } from 'lucide-react';

const KPICards = ({ data, filters }) => {
  if (!data || !data.current) {
    return <div className="kpi-cards">Loading KPIs...</div>;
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

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  const getChangeIcon = (change) => {
    const changeValue = parseFloat(change);
    return changeValue >= 0 ? <TrendingUp className="change-icon positive" /> : <TrendingDown className="change-icon negative" />;
  };

  const getChangeClass = (change) => {
    const changeValue = parseFloat(change);
    return changeValue >= 0 ? 'positive' : 'negative';
  };

  // Create safe fallback values for changes
  const safeChanges = data.changes || {};
  
  const kpiData = [
    {
      title: 'Ecommerce Revenue',
      value: formatCurrency(data.current.ecommerceRevenue),
      change: safeChanges.ecommerceRevenue?.change || 0,
      absolute: formatCurrency(safeChanges.ecommerceRevenue?.absolute || 0),
      icon: <DollarSign className="kpi-icon" />,
      color: '#1e40af'
    },
    {
      title: 'New Customers',
      value: formatNumber(data.current.newCustomers),
      change: safeChanges.newCustomers?.change || 0,
      absolute: formatNumber(safeChanges.newCustomers?.absolute || 0),
      icon: <Users className="kpi-icon" />,
      color: '#dc2626'
    },
    {
      title: 'Repeat Purchase Rate',
      value: formatPercentage(data.current.repeatPurchaseRate),
      change: safeChanges.repeatPurchaseRate?.change || 0,
      absolute: `+${safeChanges.repeatPurchaseRate?.absolute || 0}%`,
      icon: <Repeat className="kpi-icon" />,
      color: '#059669'
    },
    {
      title: 'Average Order Value',
      value: formatCurrency(data.current.averageOrderValue),
      change: safeChanges.averageOrderValue?.change || 0,
      absolute: formatCurrency(safeChanges.averageOrderValue?.absolute || 0),
      icon: <ShoppingCart className="kpi-icon" />,
      color: '#dc2626'
    },
    {
      title: 'Ecommerce Conversion Rate',
      value: formatPercentage(data.current.ecommerceConversionRate),
      change: safeChanges.ecommerceConversionRate?.change || 0,
      absolute: `+${safeChanges.ecommerceConversionRate?.absolute || 0}%`,
      icon: <Percent className="kpi-icon" />,
      color: '#059669'
    }
  ];

  return (
    <div className="kpi-cards">
      {kpiData.map((kpi, index) => (
        <div key={index} className="kpi-card">
          <div className="kpi-header">
            <div className="kpi-icon-container" style={{ backgroundColor: kpi.color + '20' }}>
              {React.cloneElement(kpi.icon, { style: { color: kpi.color } })}
            </div>
            <div className="kpi-title">{kpi.title}</div>
          </div>
          
          <div className="kpi-value">{kpi.value}</div>
          
          <div className={`kpi-change ${getChangeClass(kpi.change)}`}>
            {getChangeIcon(kpi.change)}
            <span className="change-percentage">
              {kpi.change >= 0 ? '+' : ''}{kpi.change}%
            </span>
            <span className="change-absolute">({kpi.absolute})</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KPICards;
