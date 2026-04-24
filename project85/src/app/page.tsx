'use client';
import React from 'react';
import Image from 'next/image';

const Home = () => {
  return (
    <main className="bg-white text-gray-800">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-white">
        <Image
          src="/blog.webp"
          alt="Background"
          layout="fill"
          objectFit="cover"
          className="z-0 opacity-100"
          priority
        />
        <div className="z-10 text-center px-4 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 drop-shadow-lg">
            Build Faster, Launch Smarter
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-200">
            Craft stunning web experiences with modern tech — Next.js 15 and Tailwind CSS.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition duration-300 shadow-lg">
            Get Started
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Feature 1 */}
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition duration-300">
              <Image src="/medical.jpg" alt="Fast" width={64} height={64} className="mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Blazing Fast</h3>
              <p className="text-gray-600">Built with performance in mind using Next.js and optimized assets.</p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition duration-300">
              <Image src="/medical.jpg" alt="Responsive" width={64} height={64} className="mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Responsive Design</h3>
              <p className="text-gray-600">Mobile-first, responsive layout that works on every screen size.</p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition duration-300">
              <Image src="/blog.webp" alt="Secure" width={64} height={64} className="mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Secure by Default</h3>
              <p className="text-gray-600">Modern security practices and tools integrated from the start.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
