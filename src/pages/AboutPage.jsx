const AboutPage = () => {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">About Student Dashboard</h1>
        <p className="text-gray-600 mt-2">Learn more about this project and its features</p>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="prose max-w-none">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Project Overview</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            This Student Dashboard is a comprehensive web application built with React that allows users to manage student records efficiently. 
            The application demonstrates modern web development practices and includes various features for student data management.
          </p>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">Key Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">🔐 Authentication</h4>
              <p className="text-blue-700 text-sm">Secure login system with credential validation</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">➕ Add Students</h4>
              <p className="text-green-700 text-sm">Comprehensive form with validation for adding new students</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-2">📋 View Students</h4>
              <p className="text-purple-700 text-sm">Organized dashboard displaying all student records</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-2">✏️ Edit & Delete</h4>
              <p className="text-yellow-700 text-sm">Update existing records or remove students</p>
            </div>
            <div className="bg-indigo-50 p-4 rounded-lg">
              <h4 className="font-semibold text-indigo-800 mb-2">💾 Data Persistence</h4>
              <p className="text-indigo-700 text-sm">LocalStorage integration for data persistence</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <h4 className="font-semibold text-red-800 mb-2">🌍 API Integration</h4>
              <p className="text-red-700 text-sm">REST Countries API for vacation destinations</p>
            </div>
          </div>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">Technologies Used</h3>
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <span className="text-blue-600 font-bold">R</span>
                </div>
                <p className="font-medium text-gray-700">React 18</p>
                <p className="text-xs text-gray-500">UI Library</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 p-3 rounded-full w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <span className="text-purple-600 font-bold">RR</span>
                </div>
                <p className="font-medium text-gray-700">React Router</p>
                <p className="text-xs text-gray-500">Routing</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 p-3 rounded-full w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <span className="text-green-600 font-bold">A</span>
                </div>
                <p className="font-medium text-gray-700">Axios</p>
                <p className="text-xs text-gray-500">HTTP Client</p>
              </div>
              <div className="text-center">
                <div className="bg-cyan-100 p-3 rounded-full w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <span className="text-cyan-600 font-bold">TW</span>
                </div>
                <p className="font-medium text-gray-700">Tailwind CSS</p>
                <p className="text-xs text-gray-500">Styling</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 p-3 rounded-full w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <span className="text-orange-600 font-bold">LS</span>
                </div>
                <p className="font-medium text-gray-700">LocalStorage</p>
                <p className="text-xs text-gray-500">Data Storage</p>
              </div>
              <div className="text-center">
                <div className="bg-pink-100 p-3 rounded-full w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <span className="text-pink-600 font-bold">V</span>
                </div>
                <p className="font-medium text-gray-700">Vite</p>
                <p className="text-xs text-gray-500">Build Tool</p>
              </div>
            </div>
          </div>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">Student Information Collected</h3>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Personal Details</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• First name & Last name</li>
                  <li>• Gender selection</li>
                  <li>• Age validation</li>
                  <li>• Email with format validation</li>
                  <li>• Place of residence</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">Academic & Other</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Course information</li>
                  <li>• GPA (0.0 - 4.0 scale)</li>
                  <li>• Personal biography</li>
                  <li>• Vacation destination (API-powered)</li>
                </ul>
              </div>
            </div>
          </div>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">Application Architecture</h3>
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700"><strong>Context API:</strong> State management for authentication and student data</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-700"><strong>Protected Routes:</strong> Authentication-based route protection</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-gray-700"><strong>Form Validation:</strong> Client-side validation with real-time feedback</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-gray-700"><strong>Responsive Design:</strong> Mobile-first approach with Tailwind CSS</span>
              </div>
            </div>
          </div>

          <h3 className="text-xl font-semibold text-gray-700 mb-3">Demo Credentials</h3>
          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
            <p className="text-yellow-800 font-medium mb-2">Use these credentials to access the application:</p>
            <div className="bg-white p-3 rounded border">
              <p><strong>Username:</strong> admin</p>
              <p><strong>Password:</strong> quincy123#</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;