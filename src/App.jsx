import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import Header from './components/Header';
import KPICards from './components/KPICards';
import RevenueChart from './components/RevenueChart';
import ProductChart from './components/ProductChart';
import MarketingChart from './components/MarketingChart';
import StateMap from './components/StateMap';
import DeviceChart from './components/DeviceChart';
import { 
  fetchKPIs, 
  fetchRevenueOverTime, 
  fetchProducts, 
  fetchMarketingChannels, 
  fetchStates, 
  fetchDevices 
} from './services/api';

function App() {
  const [data, setData] = useState({
    kpis: null,
    revenueOverTime: [],
    products: [],
    marketingChannels: [],
    states: [],
    devices: []
  });
  
  const [filters, setFilters] = useState({
    startDate: '2022-01-01',
    endDate: '2023-12-31',
    comparisonPeriod: 'Previous Year',
    primaryKPI: 'ecommerceRevenue',
    breakdownBy: 'time'
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const [kpisData, revenueData, productsData, marketingData, statesData, devicesData] = await Promise.allSettled([
        fetchKPIs(filters),
        fetchRevenueOverTime(filters),
        fetchProducts(filters),
        fetchMarketingChannels(filters),
        fetchStates(filters),
        fetchDevices(filters)
      ]);

      // Check if any requests failed
      const hasErrors = [kpisData, revenueData, productsData, marketingData, statesData, devicesData]
        .some(result => result.status === 'rejected');
      
      if (hasErrors) {
        setError('Some data could not be loaded. Please check if the backend server is running.');
      }

      const newData = {
        kpis: kpisData.status === 'fulfilled' ? kpisData.value : null,
        revenueOverTime: revenueData.status === 'fulfilled' ? revenueData.value : [],
        products: productsData.status === 'fulfilled' ? productsData.value : [],
        marketingChannels: marketingData.status === 'fulfilled' ? marketingData.value : [],
        states: statesData.status === 'fulfilled' ? statesData.value : [],
        devices: devicesData.status === 'fulfilled' ? devicesData.value : []
      };
      
      setData(newData);
    } catch (error) {
      console.error('Error loading data:', error);
      setError('Failed to load dashboard data. Please check if the backend server is running.');
      // Set default empty data to prevent crashes
      setData({
        kpis: null,
        revenueOverTime: [],
        products: [],
        marketingChannels: [],
        states: [],
        devices: []
      });
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Load data on component mount
  useEffect(() => {
    loadData();
  }, []);

  // Reload data when filters change (with debouncing)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      loadData();
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
  }, [filters, loadData]);

  const handleFilterChange = (newFilters) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error-message">
          <h2>Dashboard Error</h2>
          <p>{error}</p>
          <button onClick={loadData} className="retry-button">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Header filters={filters} onFilterChange={handleFilterChange} isLoading={loading} />
      
      <main className="dashboard-content">
        <KPICards data={data.kpis} filters={filters} />
        
        <div className="charts-grid">
          <div className="chart-container">
            <RevenueChart key={`revenue-${filters.startDate}-${filters.endDate}`} data={data.revenueOverTime} filters={filters} />
          </div>
          
          <div className="chart-container">
            <ProductChart key={`products-${filters.startDate}-${filters.endDate}`} data={data.products} filters={filters} />
          </div>
          
          <div className="chart-container">
            <MarketingChart key={`marketing-${filters.startDate}-${filters.endDate}`} data={data.marketingChannels} filters={filters} />
          </div>
          
          <div className="chart-container">
            <StateMap key={`states-${filters.startDate}-${filters.endDate}`} data={data.states} filters={filters} />
          </div>
          
          <div className="chart-container">
            <DeviceChart key={`devices-${filters.startDate}-${filters.endDate}`} data={data.devices} filters={filters} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
