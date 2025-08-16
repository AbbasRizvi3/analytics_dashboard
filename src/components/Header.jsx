import React from 'react';
import { CheckCircle, Calendar, Filter, TrendingUp } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const Header = ({ filters, onFilterChange, isLoading }) => {
  const handleDateChange = (field, date) => {
    const formattedDate = date ? date.toISOString().split('T')[0] : '';
    onFilterChange({ [field]: formattedDate });
  };

  const handleFilterChange = (field, value) => {
    onFilterChange({ [field]: value });
  };

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <div className="logo">
          <CheckCircle className="logo-icon" />
          <span className="logo-text">PenPath</span>
        </div>
        <h1 className="dashboard-title">Ecommerce Performance Overview</h1>
      </div>
      
      <div className="header-filters">
        <div className="filter-section">
          <div className="filter-section-title">
            <Calendar className="filter-icon" />
            <span>Date Range</span>
            {isLoading && <span className="loading-indicator">Loading...</span>}
          </div>
          <div className="filter-row">
            <div className="filter-group">
              <label>START DATE</label>
              <DatePicker
                selected={filters.startDate ? new Date(filters.startDate) : null}
                onChange={(date) => handleDateChange('startDate', date)}
                dateFormat="M/d/yyyy"
                className="date-picker"
                placeholderText="Select start date"
                minDate={new Date('2019-01-01')}
                maxDate={new Date('2023-12-31')}
              />
            </div>
            
            <div className="filter-group">
              <label>END DATE</label>
              <DatePicker
                selected={filters.endDate ? new Date(filters.endDate) : null}
                onChange={(date) => handleDateChange('endDate', date)}
                dateFormat="M/d/yyyy"
                className="date-picker"
                placeholderText="Select end date"
                minDate={new Date('2019-01-01')}
                maxDate={new Date('2023-12-31')}
              />
            </div>
          </div>
        </div>

        <div className="filter-section">
          <div className="filter-section-title">
            <TrendingUp className="filter-icon" />
            <span>KPI & Breakdown</span>
          </div>
          <div className="filter-row">
            <div className="filter-group">
              <label>PRIMARY KPI</label>
              <select 
                value={filters.primaryKPI || 'ecommerceRevenue'} 
                onChange={(e) => handleFilterChange('primaryKPI', e.target.value)}
                className="kpi-select"
              >
                <option value="ecommerceRevenue">Ecommerce Revenue</option>
                <option value="newCustomers">New Customers</option>
                <option value="repeatPurchaseRate">Repeat Purchase Rate</option>
                <option value="averageOrderValue">Average Order Value</option>
                <option value="ecommerceConversionRate">Conversion Rate</option>
              </select>
            </div>
            
            <div className="filter-group">
              <label>BREAKDOWN BY</label>
              <select 
                value={filters.breakdownBy || 'time'} 
                onChange={(e) => handleFilterChange('breakdownBy', e.target.value)}
                className="breakdown-select"
              >
                <option value="time">Time Period</option>
                <option value="product">Product</option>
                <option value="marketing">Marketing Channel</option>
                <option value="state">State</option>
                <option value="device">Device Type</option>
              </select>
            </div>
            
            <div className="filter-group">
              <label>COMPARISON</label>
              <select 
                value={filters.comparisonPeriod || 'Previous Year'} 
                onChange={(e) => handleFilterChange('comparisonPeriod', e.target.value)}
                className="comparison-select"
              >
                <option value="Previous Year">Previous Year</option>
                <option value="Previous Month">Previous Month</option>
                <option value="Previous Week">Previous Week</option>
                <option value="None">No Comparison</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      
      <div className="header-actions">
        <div className="active-filters">
          <span className="filter-label">Active Filters:</span>
          <span className="filter-value">
            {filters.startDate && filters.endDate && 
              `${new Date(filters.startDate).toLocaleDateString()} - ${new Date(filters.endDate).toLocaleDateString()}`
            }
          </span>
          <span className="filter-value">
            {filters.breakdownBy && `Breakdown: ${filters.breakdownBy}`}
          </span>
          <span className="filter-value">
            {filters.comparisonPeriod && `Compare: ${filters.comparisonPeriod}`}
          </span>
        </div>
        <div className="action-buttons">
          <button className="refresh-btn" onClick={() => window.location.reload()} disabled={isLoading}>
            <Filter className="refresh-icon" />
            {isLoading ? 'Loading...' : 'Refresh Data'}
          </button>
          <button className="view-all-btn">
            View All Dashboards
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
