import React from "react";
import { FaHeart, FaUsers, FaTrophy, FaGlobe } from "react-icons/fa";

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-purple-600 font-semibold text-sm mb-4 px-4 py-2 bg-purple-50 rounded-full">
                📖 Our Story
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Fashion Forward Since Day One
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed">
                We're on a mission to make premium fashion accessible to
                everyone. Built by fashion enthusiasts, for fashion enthusiasts
                who refuse to compromise on quality or style.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <div className="text-center">
                  <p className="text-4xl font-bold text-purple-600">50K+</p>
                  <p className="text-gray-600 text-sm">Happy Customers</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-pink-600">10K+</p>
                  <p className="text-gray-600 text-sm">Products</p>
                </div>
                <div className="text-center">
                  <p className="text-4xl font-bold text-orange-600">98%</p>
                  <p className="text-gray-600 text-sm">Satisfaction</p>
                </div>
              </div>
            </div>
            <div className="hidden md:block relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-200 to-pink-200 rounded-2xl blur-3xl opacity-40"></div>
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop"
                alt="Our Team"
                className="relative w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Our Mission
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6">
                We believe in bringing you the finest products from around the
                world. Our passion is to create a seamless shopping experience
                where quality meets affordability.
              </p>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                Every product we offer is carefully curated to ensure it meets
                our high standards of excellence, bringing you nothing but the
                best.
              </p>
            </div>
            <div className="bg-linear-to-br from-indigo-100 to-purple-100 rounded-2xl p-12 text-center">
              <div className="text-8xl mb-6">🎯</div>
              <h3 className="text-3xl font-bold text-indigo-600">
                Quality First
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              What drives us every day
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <FaHeart className="text-5xl text-red-500" />,
                title: "Customer Love",
                desc: "Your satisfaction is our top priority",
              },
              {
                icon: <FaUsers className="text-5xl text-blue-500" />,
                title: "Community",
                desc: "Building relationships that last",
              },
              {
                icon: <FaTrophy className="text-5xl text-yellow-500" />,
                title: "Excellence",
                desc: "Committed to the highest quality",
              },
              {
                icon: <FaGlobe className="text-5xl text-green-500" />,
                title: "Global Reach",
                desc: "Serving customers worldwide",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="mb-6 flex justify-center">{value.icon}</div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "50K+", label: "Happy Customers" },
              { number: "10K+", label: "Products Sold" },
              { number: "98%", label: "Satisfaction Rate" },
              { number: "24/7", label: "Support Available" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-linear-to-br from-indigo-50 to-purple-50 rounded-2xl p-8"
              >
                <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-indigo-600 mb-3">
                  {stat.number}
                </p>
                <p className="text-base sm:text-lg text-gray-700 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Meet Our Team
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              The people behind our success
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alex Johnson", role: "Founder & CEO", emoji: "👨‍💼" },
              { name: "Sarah Williams", role: "Head of Design", emoji: "👩‍🎨" },
              { name: "Michael Brown", role: "Customer Success", emoji: "👨‍💻" },
            ].map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="text-6xl sm:text-7xl lg:text-8xl mb-6">
                  {member.emoji}
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2">
                  {member.name}
                </h3>
                <p className="text-indigo-600 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-linear-to-br from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Join Our Journey
          </h2>
          <p className="text-base sm:text-lg mb-8 opacity-90">
            Be part of a community that values quality and excellence
          </p>
          <a
            href="/product"
            className="inline-block bg-white text-indigo-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition transform hover:scale-105 shadow-2xl"
          >
            Start Shopping
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
