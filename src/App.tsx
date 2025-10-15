function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Laytime Calculator</h1>
              <p className="text-primary-100 text-sm">Standalone Maritime Calculator</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-primary-200">v0.1.0 MVP</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-center py-12">
            <div className="mb-6">
              <svg
                className="mx-auto h-24 w-24 text-primary-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Welcome to Laytime Calculator
            </h2>

            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              A standalone, platform-independent maritime laytime calculator.
              Calculate laytime accurately on desktop and mobile, works offline,
              and stores everything locally in your browser.
            </p>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
              <div className="p-4 bg-primary-50 rounded-lg">
                <h3 className="font-semibold text-primary-900 mb-2">Offline First</h3>
                <p className="text-sm text-primary-700">
                  Works completely offline after initial load. No internet required.
                </p>
              </div>

              <div className="p-4 bg-primary-50 rounded-lg">
                <h3 className="font-semibold text-primary-900 mb-2">Mobile Ready</h3>
                <p className="text-sm text-primary-700">
                  Responsive design works on desktop, tablet, and mobile devices.
                </p>
              </div>

              <div className="p-4 bg-primary-50 rounded-lg">
                <h3 className="font-semibold text-primary-900 mb-2">Local Storage</h3>
                <p className="text-sm text-primary-700">
                  All data stored securely in your browser. You own your data.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-md">
                New Calculation
              </button>

              <button className="px-6 py-3 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors">
                View Saved Calculations
              </button>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                <strong>Status:</strong> Project initialized - MVP in development
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Desktop and mobile compatible | Works offline | No backend required
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            Standalone Laytime Calculator MVP - All data stored locally in your browser
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
