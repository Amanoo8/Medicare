"use client";

import { motion } from "framer-motion";
import {
  FaHeartbeat,
  FaTruck,
  FaUserMd,
  FaShieldAlt,
  FaStar,
  FaPhoneAlt,
  FaPills,
} from "react-icons/fa";

export default function Page() {
  const products = [
    {
      name: "Pain Relief Tablets",
      price: "₹199",
      image:
        "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae",
    },
    {
      name: "Vitamin Supplements",
      price: "₹299",
      image:
        "https://images.unsplash.com/photo-1576671081837-49000212a370",
    },
    {
      name: "Medical Kit",
      price: "₹499",
      image:
        "https://images.unsplash.com/photo-1603398938378-e54eab446dde",
    },
  ];

  return (
    <main className="bg-white text-gray-900 overflow-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-green-600">
            MediCare+
          </h1>

          <div className="hidden md:flex gap-8 font-medium">
            <a href="#home">Home</a>
            <a href="#products">Products</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>

          <button className="bg-green-600 text-white px-5 py-2 rounded-full">
            Order Now
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="min-h-screen flex items-center bg-gradient-to-br from-green-50 to-white pt-24"
      >
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">
              #1 Trusted Medical Store
            </span>

            <h1 className="text-6xl font-bold mt-6 leading-tight">
              Your Health,
              <span className="text-green-600"> Delivered </span>
              To Your Doorstep
            </h1>

            <p className="text-lg text-gray-600 mt-6">
              Get medicines, healthcare products, vitamins,
              and expert consultation with fast delivery and
              genuine products.
            </p>

            <div className="flex gap-4 mt-8">
              <button className="bg-green-600 text-white px-8 py-4 rounded-xl">
                Shop Medicines
              </button>

              <button className="border px-8 py-4 rounded-xl">
                Consult Doctor
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: .8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <img
              src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88"
              className="rounded-3xl shadow-2xl"
              alt=""
            />
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-6">
          {[
            {
              icon: <FaTruck />,
              title: "Fast Delivery",
            },
            {
              icon: <FaShieldAlt />,
              title: "100% Genuine",
            },
            {
              icon: <FaUserMd />,
              title: "Doctor Support",
            },
            {
              icon: <FaHeartbeat />,
              title: "Health First",
            },
          ].map((item, index) => (
            <motion.div
              whileHover={{ y: -10 }}
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg"
            >
              <div className="text-4xl text-green-600">
                {item.icon}
              </div>

              <h3 className="font-bold text-xl mt-4">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section
        id="products"
        className="py-24 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl font-bold">
            Featured Products
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {products.map((item, index) => (
              <motion.div
                whileHover={{ scale: 1.03 }}
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-xl"
              >
                <img
                  src={item.image}
                  className="h-72 w-full object-cover"
                  alt=""
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold">
                    {item.name}
                  </h3>

                  <p className="text-green-600 font-bold mt-2">
                    {item.price}
                  </p>

                  <button className="w-full mt-6 bg-green-600 text-white py-3 rounded-xl">
                    Add To Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="py-24"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1"
              className="rounded-3xl"
              alt=""
            />

            <div>
              <h2 className="text-5xl font-bold">
                Healthcare Beyond Medicines
              </h2>

              <div className="space-y-6 mt-10">
                <div className="flex gap-4">
                  <FaPills className="text-green-600 text-2xl" />
                  <p>Prescription Medicines</p>
                </div>

                <div className="flex gap-4">
                  <FaUserMd className="text-green-600 text-2xl" />
                  <p>Online Doctor Consultation</p>
                </div>

                <div className="flex gap-4">
                  <FaTruck className="text-green-600 text-2xl" />
                  <p>Same Day Delivery</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-green-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-5xl font-bold">
            Happy Customers
          </h2>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white p-8 rounded-3xl shadow-lg"
              >
                <div className="flex text-yellow-500">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>

                <p className="mt-4 text-gray-600">
                  Excellent service and genuine medicines.
                  Delivery was very fast.
                </p>

                <h4 className="font-bold mt-4">
                  Customer {item}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-5xl font-bold">
            Ready To Order Medicines?
          </h2>

          <p className="mt-6 text-gray-600">
            Join thousands of customers who trust us
            for healthcare needs.
          </p>

          <button className="mt-8 bg-green-600 text-white px-10 py-4 rounded-xl">
            Start Shopping
          </button>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-24 bg-gray-100"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-5xl font-bold">
                Contact Us
              </h2>

              <p className="mt-6 text-gray-600">
                Need assistance? Our healthcare experts
                are available 24/7.
              </p>

              <div className="flex items-center gap-4 mt-8">
                <FaPhoneAlt />
                <span>+91 9876543210</span>
              </div>
            </div>

            <form className="bg-white p-8 rounded-3xl shadow-lg">
              <input
                placeholder="Name"
                className="w-full border p-4 rounded-xl mb-4"
              />

              <input
                placeholder="Email"
                className="w-full border p-4 rounded-xl mb-4"
              />

              <textarea
                rows="5"
                placeholder="Message"
                className="w-full border p-4 rounded-xl"
              />

              <button className="w-full mt-4 bg-green-600 text-white py-4 rounded-xl">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between">
          <h2 className="text-3xl font-bold text-green-500">
            MediCare+
          </h2>

          <p>
            © 2026 MediCare+. All Rights Reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}