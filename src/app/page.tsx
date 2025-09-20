// src/app/page.tsx

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 py-20 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <h1 className="text-5xl font-extrabold mb-4">
          Welcome to Our Website 🚀
        </h1>
        <p className="text-lg max-w-2xl mb-6">
          Ye Next.js + Tailwind CSS ka 6th design hai. Isme ek proper landing page
          structure hai jisme hero section, features aur footer included hain.
        </p>
        <div className="flex gap-4">
          <a
            href="/about"
            className="px-6 py-3 bg-white text-blue-600 rounded-lg shadow hover:bg-gray-100 transition"
          >
            Learn More
          </a>
          <a
            href="/contact"
            className="px-6 py-3 bg-yellow-400 text-black rounded-lg shadow hover:bg-yellow-500 transition"
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-gray-100">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
          Why Choose Us?
        </h2>
        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition text-center">
            <h3 className="text-2xl font-semibold mb-3">⚡ Fast</h3>
            <p className="text-gray-600">Hamari websites super fast aur responsive hoti hain.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition text-center">
            <h3 className="text-2xl font-semibold mb-3">🎨 Modern Design</h3>
            <p className="text-gray-600">Beautiful aur clean UI Tailwind CSS ke sath.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow hover:scale-105 transition text-center">
            <h3 className="text-2xl font-semibold mb-3">🔒 Secure</h3>
            <p className="text-gray-600">Best practices ke sath safe aur secure websites.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        © 2025 My Website. All rights reserved.
      </footer>
    </main>
  );
}
