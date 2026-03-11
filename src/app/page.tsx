import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-red-800 text-white px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <span className="text-red-800 font-bold text-xl">M</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">Makerere University</h1>
              <p className="text-sm text-red-200">Business School</p>
            </div>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#about" className="hover:text-red-200 transition">About</a>
            <a href="#programs" className="hover:text-red-200 transition">Programs</a>
            <a href="#admissions" className="hover:text-red-200 transition">Admissions</a>
            <a href="#contact" className="hover:text-red-200 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-900 via-red-800 to-red-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to Makerere University Business School
          </h2>
          <p className="text-xl md:text-2xl text-red-100 mb-10 max-w-3xl mx-auto">
            Shaping future business leaders through excellence in education, research, and innovation
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a href="#programs" className="bg-white text-red-800 px-8 py-3 rounded-full font-semibold hover:bg-red-100 transition">
              Explore Programs
            </a>
            <a href="#contact" className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-red-800 transition">
              Apply Now
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">About Us</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-14 h-14 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-3xl">🎓</span>
              </div>
              <h4 className="text-xl font-semibold mb-3">Excellence in Education</h4>
              <p className="text-gray-600">Providing world-class business education that prepares students for the global marketplace.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-14 h-14 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-3xl">🔬</span>
              </div>
              <h4 className="text-xl font-semibold mb-3">Research & Innovation</h4>
              <p className="text-gray-600">Conducting cutting-edge research that addresses real-world business challenges.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="w-14 h-14 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-3xl">🌍</span>
              </div>
              <h4 className="text-xl font-semibold mb-3">Community Impact</h4>
              <p className="text-gray-600">Empowering businesses and communities through knowledge transfer and partnerships.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-4 text-gray-800">Our Programs</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            We offer a range of undergraduate and postgraduate programs designed to meet the evolving needs of the business world.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Bachelor of Business Administration", duration: "4 Years", icon: "📊" },
              { title: "Bachelor of Science in Accounting", duration: "4 Years", icon: "💰" },
              { title: "Master of Business Administration", duration: "2 Years", icon: "📈" },
              { title: "Master of Science in Finance", duration: "2 Years", icon: "💵" },
              { title: "Diploma in Business Management", duration: "2 Years", icon: "🏢" },
              { title: "Certificate in Entrepreneurship", duration: "1 Year", icon: "🚀" },
            ].map((program, i) => (
              <div key={i} className="border-2 border-gray-200 rounded-xl p-6 hover:border-red-500 hover:shadow-lg transition">
                <span className="text-4xl mb-4 block">{program.icon}</span>
                <h4 className="text-lg font-semibold mb-2">{program.title}</h4>
                <p className="text-gray-500">{program.duration}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-red-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold mb-2">5000+</p>
              <p className="text-red-200">Students</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">150+</p>
              <p className="text-red-200">Lecturers</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">10000+</p>
              <p className="text-red-200">Alumni</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">50+</p>
              <p className="text-red-200">Partner Institutions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions Section */}
      <section id="admissions" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Admissions</h3>
          <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
            <h4 className="text-xl font-semibold mb-6">How to Apply</h4>
            <ol className="space-y-4">
              {[
                "Choose your desired program",
                "Check the admission requirements",
                "Submit your application online",
                "Attend the entrance interview (if required)",
                "Receive your admission letter",
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="bg-red-800 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 text-center">
              <a href="#" className="inline-block bg-red-800 text-white px-8 py-3 rounded-full font-semibold hover:bg-red-900 transition">
                Apply Online
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">Contact Us</h3>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-xl font-semibold mb-6">Get in Touch</h4>
              <div className="space-y-4">
                <p className="flex items-center gap-3">
                  <span className="text-2xl">📍</span>
                  <span>Makerere University, Kampala, Uganda</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-2xl">📧</span>
                  <span>buschool@mak.ac.ug</span>
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-2xl">📞</span>
                  <span>+256 414 532 100</span>
                </p>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-semibold mb-6">Send us a Message</h4>
              <form className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500" />
                <input type="email" placeholder="Your Email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500" />
                <textarea placeholder="Your Message" rows={4} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"></textarea>
                <button type="submit" className="bg-red-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-900 transition">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>&copy; 2024 Makerere University Business School. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}