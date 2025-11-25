import { useState, useEffect } from 'react';
import { FaEnvelope, FaUser, FaCalendar, FaTrash, FaExclamationTriangle, FaSync } from 'react-icons/fa';

function Admin() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('http://localhost:8000/admin/contacts');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setContacts(data.contacts || []);
      
    } catch (error) {
      console.error('Error fetching contacts:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl flex items-center gap-3">
          <FaSync className="animate-spin" />
          Loading messages...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md">
          <FaExclamationTriangle className="text-6xl text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Error Loading Messages</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-sm text-gray-500 mb-4">
            Make sure your backend is running on http://localhost:8000
          </p>
          <button 
            onClick={fetchContacts}
            className="bg-naija-green text-white px-6 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2 mx-auto"
          >
            <FaSync />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <FaEnvelope className="text-naija-green" />
              Contact Messages ({contacts.length})
            </h1>
            <button 
              onClick={fetchContacts}
              className="bg-naija-green text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2"
            >
              <FaSync />
              Refresh
            </button>
          </div>
          
          {contacts.length === 0 ? (
            <div className="text-center py-12">
              <FaEnvelope className="text-6xl text-gray-400 mx-auto mb-4" />
              <p className="text-xl text-gray-600 dark:text-gray-300">No messages yet</p>
              <p className="text-gray-500 mt-2">Contact form submissions will appear here</p>
            </div>
          ) : (
            <div className="space-y-4">
              {contacts.map(contact => (
                <div key={contact.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <FaUser className="text-naija-green" />
                      <div>
                        <h3 className="font-semibold text-lg">{contact.name}</h3>
                        <a 
                          href={`mailto:${contact.email}`}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          {contact.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <FaCalendar className="text-xs" />
                      {formatDate(contact.submitted_at)}
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {contact.message}
                    </p>
                  </div>
                  
                  <div className="mt-4 flex justify-between items-center text-sm text-gray-500">
                    <span>IP: {contact.ip_address || 'N/A'}</span>
                    <span>Browser: {contact.user_agent ? contact.user_agent.substring(0, 50) + '...' : 'N/A'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Admin;