'use client';

import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            About BitLinks
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transforming long, complex URLs into short, shareable links - making the web easier to navigate, one link at a time.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            The purpose of creating BitLinks is to make your digital life easier. We understand that sharing long URLs is difficult - in social media posts, messages, or presentations.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed mt-4">
            That's why we built a simple, fast, and reliable URL shortening service that instantly makes your links short and professional.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto">
          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Lightning Fast</h3>
            <p className="text-gray-600">
              Shorten your URLs in seconds. No signup, no complications - just paste and shorten!
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Secure & Reliable</h3>
            <p className="text-gray-600">
              Your links stay safe. We securely store every URL and ensure they always work.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Easy to Share</h3>
            <p className="text-gray-600">
              Short links are easy to copy, share, and manage. Perfect for social media!
            </p>
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-linear-to-r from-blue-500 to-purple-600 rounded-2xl shadow-xl p-8 mb-12 max-w-4xl mx-auto text-white">
          <h2 className="text-3xl font-bold mb-8 text-center">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-white text-blue-600 rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-3">
                1
              </div>
              <h3 className="font-bold mb-2">Paste Your URL</h3>
              <p className="text-sm text-blue-100">
                Paste your long URL in the input box
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white text-blue-600 rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-3">
                2
              </div>
              <h3 className="font-bold mb-2">Click Shorten</h3>
              <p className="text-sm text-blue-100">
                Just one click and the magic happens!
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white text-blue-600 rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-3">
                3
              </div>
              <h3 className="font-bold mb-2">Get Short Link</h3>
              <p className="text-sm text-blue-100">
                Your short URL is instantly ready
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white text-blue-600 rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-3">
                4
              </div>
              <h3 className="font-bold mb-2">Share Anywhere</h3>
              <p className="text-sm text-blue-100">
                Share anywhere - social media, email, SMS!
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Why Choose BitLinks?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <span className="text-green-500 text-2xl">✓</span>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">No Registration Required</h3>
                <p className="text-gray-600">
                  No need to create an account - use it directly!
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="text-green-500 text-2xl">✓</span>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">100% Free</h3>
                <p className="text-gray-600">
                  Always free - no hidden charges!
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="text-green-500 text-2xl">✓</span>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Custom Short URLs</h3>
                <p className="text-gray-600">
                  You can create your own custom short link
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <span className="text-green-500 text-2xl">✓</span>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">Mobile Friendly</h3>
                <p className="text-gray-600">
                  Works perfectly on every device - phone, tablet, desktop
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-linear-to-r from-purple-600 to-blue-600 rounded-2xl shadow-xl p-12 text-center text-white max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Shorten Your URLs?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Try it now and see how easy it is!
          </p>
          <Link
            href="/shorten"
            className="inline-block bg-white text-blue-600 font-bold px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
          >
            Start Shortening Now →
          </Link>
        </div>
      </div>
    </div>
  );
}