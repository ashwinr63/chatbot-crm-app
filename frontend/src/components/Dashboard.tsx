import React, { useState, useEffect } from 'react';
import { useChat } from '../contexts/ChatContext';
import { getApiInfo, getAnalytics, getHealthStatus, reloadData } from '../services/apiService';

interface ApiInfo {
  api_version: string;
  model: string;
  embedding_model: string;
  dataset: string;
  doc_count: number;
  cache_size: number;
  endpoints: string[];
  features: string[];
}

interface Analytics {
  total_queries: number;
  cache_hit_rate: string;
  uptime_seconds: number;
  model_status: string;
  last_updated: number;
}

interface HealthStatus {
  status: string;
  service: string;
  uptime_seconds: number;
  cache_size: number;
  model_status: string;
  version: string;
}

const Dashboard: React.FC = () => {
  const { messages, clearChat, setChatOpen } = useChat();
  const [apiInfo, setApiInfo] = useState<ApiInfo | null>(null);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [healthStatus, setHealthStatus] = useState<HealthStatus | null>(null);
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [showApiInfo, setShowApiInfo] = useState(false);

  // API functions
  const loadApiInfo = async () => {
    setDashboardLoading(true);
    try {
      const info = await getApiInfo();
      setApiInfo(info);
      setShowApiInfo(true);
    } catch (error) {
      console.error("Failed to load API info:", error);
    } finally {
      setDashboardLoading(false);
    }
  };

  const loadAnalytics = async () => {
    setDashboardLoading(true);
    try {
      const data = await getAnalytics();
      setAnalytics(data);
    } catch (error) {
      console.error("Failed to load analytics:", error);
    } finally {
      setDashboardLoading(false);
    }
  };

  const loadHealthStatus = async () => {
    setDashboardLoading(true);
    try {
      const status = await getHealthStatus();
      setHealthStatus(status);
    } catch (error) {
      console.error("Failed to load health status:", error);
    } finally {
      setDashboardLoading(false);
    }
  };

  const handleReloadData = async () => {
    setDashboardLoading(true);
    try {
      await reloadData();
      alert("Data reloaded successfully!");
      // Refresh dashboard data
      await Promise.all([loadApiInfo(), loadAnalytics(), loadHealthStatus()]);
    } catch (error) {
      console.error("Failed to reload data:", error);
      alert("Failed to reload data. Please try again.");
    } finally {
      setDashboardLoading(false);
    }
  };

  const handleViewOrders = () => {
    // Simulate opening orders page or triggering order-related action
    setChatOpen(true);
    // Could also send a pre-filled message about orders
  };

  const handleCustomerSupport = () => {
    // Simulate opening support page or triggering support action
    setChatOpen(true);
    // Could also send a pre-filled message about support
  };

  // Load dashboard data on mount
  useEffect(() => {
    loadApiInfo();
    loadAnalytics();
    loadHealthStatus();
  }, []);

  return (
    <div className="flex-1 flex flex-col p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow duration-300">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Quick Actions
          </h3>
          <div className="space-y-3">
            <button
              onClick={handleViewOrders}
              className="w-full text-left p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all duration-200 transform hover:scale-105 border border-blue-200 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div>
                  <span className="font-medium text-blue-900">View Orders</span>
                  <p className="text-sm text-blue-600">Track and manage orders</p>
                </div>
              </div>
            </button>
            <button
              onClick={handleCustomerSupport}
              className="w-full text-left p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg hover:from-green-100 hover:to-green-200 transition-all duration-200 transform hover:scale-105 border border-green-200 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <div>
                  <span className="font-medium text-green-900">Customer Support</span>
                  <p className="text-sm text-green-600">Get help with your account</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow duration-300">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Recent Activity
          </h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {messages.slice(-3).map((msg, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg hover:from-gray-100 hover:to-gray-200 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-2 ${msg.sender === 'user' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {msg.sender === 'user' ? 'You' : 'Assistant'}
                  </p>
                  <p className="text-sm text-gray-600 truncate">{msg.text}</p>
                  {msg.timestamp && (
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {messages.length === 0 && (
              <div className="text-center py-8">
                <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <p className="text-gray-500 text-sm">No recent activity</p>
              </div>
            )}
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow duration-300">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            System Status
          </h3>

          {dashboardLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="ml-2 text-gray-600">Loading...</span>
            </div>
          ) : (
            <div className="space-y-4">
              {/* API Status */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">API Status</span>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${healthStatus?.status === 'healthy' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  <span className="text-sm text-gray-600">{healthStatus?.status || 'Unknown'}</span>
                </div>
              </div>

              {/* Model Status */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">AI Model</span>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${healthStatus?.model_status === 'operational' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                  <span className="text-sm text-gray-600">{healthStatus?.model_status || 'Unknown'}</span>
                </div>
              </div>

              {/* Document Count */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Documents</span>
                <span className="text-sm text-gray-600">{apiInfo?.doc_count?.toLocaleString() || '0'}</span>
              </div>

              {/* Cache Size */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Cache</span>
                <span className="text-sm text-gray-600">{apiInfo?.cache_size || 0} queries</span>
              </div>

              {/* Analytics */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Total Queries</span>
                <span className="text-sm text-gray-600">{analytics?.total_queries?.toLocaleString() || '0'}</span>
              </div>

              {/* Uptime */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm font-medium text-gray-700">Uptime</span>
                <span className="text-sm text-gray-600">{Math.floor((analytics?.uptime_seconds || 0) / 3600)}h {Math.floor(((analytics?.uptime_seconds || 0) % 3600) / 60)}m</span>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-4 border-t">
                <button
                  onClick={loadApiInfo}
                  className="w-full p-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm"
                >
                  Refresh Info
                </button>
                <button
                  onClick={handleReloadData}
                  className="w-full p-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-sm"
                >
                  Reload Data
                </button>
                <button
                  onClick={clearChat}
                  className="w-full p-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors text-sm"
                >
                  Clear Chat History
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* API Information Panel */}
      {showApiInfo && apiInfo && (
        <div className="mt-8 bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              API Information
            </h3>
            <button
              onClick={() => setShowApiInfo(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-900">{apiInfo.api_version}</div>
              <div className="text-sm text-blue-600">API Version</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-900">{apiInfo.model}</div>
              <div className="text-sm text-green-600">AI Model</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-900">{apiInfo.dataset}</div>
              <div className="text-sm text-purple-600">Dataset</div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg">
              <div className="text-2xl font-bold text-orange-900">{apiInfo.doc_count.toLocaleString()}</div>
              <div className="text-sm text-orange-600">Documents</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Available Endpoints</h4>
              <div className="space-y-1">
                {apiInfo.endpoints.map((endpoint, idx) => (
                  <div key={idx} className="text-sm text-gray-600 bg-gray-50 px-3 py-1 rounded">
                    {endpoint}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Features</h4>
              <div className="space-y-1">
                {apiInfo.features.map((feature, idx) => (
                  <div key={idx} className="text-sm text-gray-600 bg-gray-50 px-3 py-1 rounded">
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
