import React from 'react';

// Main App component for the landing page
const App = () => {
  return (
    <div className="bg-gray-900 text-white font-sans antialiased">
      <main className="container mx-auto px-4 py-12">

        {/* Hero Section */}
        <section className="text-center py-20 bg-gray-800 rounded-2xl shadow-2xl mb-16">
          <h1 className="text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 mb-4">
            Own a Piece of Internet History
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Secure your permanent advertising space on a one-of-a-kind digital canvas. Your brand, your link, forever.
          </p>
          <a
            href="#" // Replace with the actual URL to your main app
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105"
          >
            Claim Your Pixels Now!
          </a>
        </section>

        {/* How It Works Section */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-gray-800 p-8 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="text-5xl mb-4 text-purple-400">1</div>
              <h3 className="text-2xl font-semibold mb-2">Buy a Block</h3>
              <p className="text-gray-400">
                Purchase a 10x10 pixel block, your permanent spot on the canvas.
              </p>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="text-5xl mb-4 text-purple-400">2</div>
              <h3 className="text-2xl font-semibold mb-2">Upload Your Ad</h3>
              <p className="text-gray-400">
                Add an image and a link to your website or social media.
              </p>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300">
              <div className="text-5xl mb-4 text-purple-400">3</div>
              <h3 className="text-2xl font-semibold mb-2">Gain Visibility</h3>
              <p className="text-gray-400">
                Your ad is live, gaining exposure and traffic for years to come.
              </p>
            </div>
          </div>
        </section>

        {/* Why Advertise Section */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">Why Advertise?</h2>
          <div className="bg-gray-800 p-10 rounded-2xl shadow-lg">
            <ul className="space-y-6 text-xl text-gray-300">
              <li className="flex items-start">
                <span className="text-green-500 text-2xl mr-4">&#10003;</span>
                <div>
                  <h4 className="font-semibold text-white">Guaranteed Permanence</h4>
                  <p className="text-base text-gray-400">Unlike other ad platforms, your ad stays on our canvas forever with a one-time payment.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 text-2xl mr-4">&#10003;</span>
                <div>
                  <h4 className="font-semibold text-white">High Visibility</h4>
                  <p className="text-base text-gray-400">Your brand becomes part of a unique cultural phenomenon that will attract global attention.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 text-2xl mr-4">&#10003;</span>
                <div>
                  <h4 className="font-semibold text-white">Simple & Transparent</h4>
                  <p className="text-base text-gray-400">Our straightforward pricing and simple process makes it easy to get started.</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="text-center py-16 bg-gray-800 rounded-2xl shadow-2xl">
          <h2 className="text-4xl font-bold mb-4">Ready to Make Your Mark?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Join the digital landscape and claim your pixel block today.
          </p>
          <a
            href="#" // Replace with the actual URL to your main app
            className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105"
          >
            Claim Your Pixels
          </a>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-center text-gray-500 py-6">
        <p>&copy; {new Date().getFullYear()} The Million Dollar Homepage. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
