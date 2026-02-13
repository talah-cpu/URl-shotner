'use client';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="bg-linear-to-b from-purple-50 to-white ">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Text Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-4xl font-bold  text-gray-900 leading-tight">
              The best URL shortener in the Market
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              We are the most straightforward URL Shortener in the world. Most of the url shorteners will track you or ask you to give your details for login. We understand your needs and hence we have created this URL shortener
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/shorten">
                <button className="bg-purple-600 cursor-pointer text-white px-5 py-2 rounded-lg font-semibold hover:bg-purple-700 transition shadow-lg">
                  Try Now
                </button>
              </Link>
             
               <button onClick={() => window.open("https://github.com/talah-cpu", "_blank")} className=" flex cursor-pointer items-center gap-2  bg-purple-600 hover:bg-purple-700 font-semibold transition shadow-lg rounded-lg text-white px-2 py-1  ">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48 0-.24-.01-.87-.01-1.71-2.78.61-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.05 1.53 1.05.9 1.54 2.36 1.1 2.94.84.09-.66.35-1.1.63-1.35-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.72.11 2.52.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.21 2.39.1 2.64.64.7 1.02 1.59 1.02 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.86 0 1.34-.01 2.42-.01 2.75 0 .26.16.58.67.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10z"
            />
          </svg>
          GitHub
        </button>
            </div>
          </div>

          {/* Right Side - Illustration */}
          <div className="flex justify-center">
            <Image
              src="/vector.jpg"
              alt="Team collaboration illustration"
           width={500}
           height={500}
              
              priority
              className="w-full max-w-lg "
            />
          </div>
        </div>
      </section>
    </main>
  );
}