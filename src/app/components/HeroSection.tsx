"use client"
import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, CheckCircle, Zap, Smartphone, BarChart3, Cloud, Cpu, ShieldCheck, Star, Users, Award, TrendingUp } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
      offset: 50,
    });
    
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % 5);
    }, 3000);
    
    // Handle scroll animations
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const valuePropositions = [
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Streamline Operations",
      description: "Automated scheduling, dispatching, and work order management.",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Boost Productivity",
      description: "Mobile-first workflows with full offline support for field teams.",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Enhance Customer Experience",
      description: "24/7 customer portal with real-time updates and transparency.",
      color: "from-purple-500 to-violet-600"
    },
    {
      icon: <ArrowRight className="h-6 w-6" />,
      title: "Increase Revenue",
      description: "Smart pricing tools, upsell workflows, and retention boosters.",
      color: "from-orange-500 to-red-600"
    }
  ];

  const whyChooseFielduo = [
    {
      icon: <Cpu className="h-5 w-5" />,
      title: "AI-Powered Scheduling",
      description: "Auto-assign jobs based on skills, location, and availability—minimizing admin and maximizing field efficiency.",
      delay: "0"
    },
    {
      icon: <Smartphone className="h-5 w-5" />,
      title: "Mobile App (Offline-First)",
      description: "Works seamlessly with or without WiFi/data. No connectivity? No problem—fieldwork continues and syncs automatically.",
      delay: "100"
    },
    {
      icon: <BarChart3 className="h-5 w-5" />,
      title: "Real-Time Analytics",
      description: "Instant dashboards and reporting for all your jobs, revenue, and technician KPIs in a single view.",
      delay: "200"
    },
    {
      icon: <Cloud className="h-5 w-5" />,
      title: "IoT & AI Integration",
      description: "Integrate smart devices, sensors, and leverage AI automation with zero hassle—future-proof your operations.",
      delay: "300"
    },
    {
      icon: <ShieldCheck className="h-5 w-5" />,
      title: "Secure Cloud Platform",
      description: "Reliable, scalable, and accessible worldwide. Rock-solid infrastructure with encryption and compliance.",
      delay: "400"
    }
  ];

  const industries = [
    "HVAC", "Plumbing", "Electrical", "Appliance Repair", "Facility Management", "Pest Control"
  ];

  const competitorsData = [
    { differentiator: "Pricing", fielduo: "Best-in-class value, no core gaps", competitors: "$0 to $119/month, features may restrict" },
    { differentiator: "Scheduling", fielduo: "AI-powered and easy to deploy", competitors: "Robust but complex" },
    { differentiator: "Mobile + Offline", fielduo: "Full features, easy setup", competitors: "Advanced offline use may be limited" },
    { differentiator: "Customer Portal", fielduo: "Fully integrated and seamless", competitors: "Often requires add-ons" }
  ];

  const stats = [
    { icon: <Users className="h-6 w-6" />, number: "10K+", label: "Happy Customers" },
    { icon: <Star className="h-6 w-6" />, number: "4.9", label: "Average Rating" },
    { icon: <Award className="h-6 w-6" />, number: "99.9%", label: "Uptime" },
    { icon: <TrendingUp className="h-6 w-6" />, number: "35%", label: "Revenue Increase" }
  ];

  // Calculate opacity based on scroll position for parallax effect
  const calculateOpacity = (start = 0, end = 300) => {
    const range = end - start;
    const opacity = 1 - Math.min(Math.max((scrollPosition - start) / range, 0), 1);
    return opacity;
  };

  // Calculate scale based on scroll position
  const calculateScale = (start = 0, end = 300) => {
    const range = end - start;
    const progress = Math.min(Math.max((scrollPosition - start) / range, 0), 1);
    return 1 - (progress * 0.1);
  };

  return (
    <div className="bg-gray-50 min-h-screen overflow-hidden">
      
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        
        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-blue-200 opacity-20 animate-float"
            style={{
              width: `${Math.random() * 20 + 5}px`,
              height: `${Math.random() * 20 + 5}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 10}s`
            }}
          ></div>
        ))}
      </div>
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white via-blue-50 to-indigo-100 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className={`text-center max-w-4xl mx-auto transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div 
              className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6 animate-bounce hover:animate-pulse"
              data-aos="fade-down"
              data-aos-delay="100"
            >
              <Zap className="h-4 w-4 mr-2" />
              #1 Field Service Platform
            </div>
            
            <h1 
              className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Transform Your Service Business with 
              <span className="block text-blue-600 animate-pulse hover:animate-tada">Fielduo</span>
            </h1>
            
            <p 
              className="text-xl text-gray-600 mb-8 leading-relaxed"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              The All-in-One Field Service Management Platform for HVAC, Plumbing, Electrical, 
              Appliance Repair & more.
            </p>

            <div 
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <button className="group bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 flex items-center justify-center transform hover:scale-105 hover:shadow-xl animate-pulse-once">
                <Play className="mr-2 h-5 w-5 group-hover:animate-ping" />
                Book a Demo
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
              
              <button className="group border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl text-lg font-medium hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 transition-all duration-300 transform hover:scale-105 animate-pulse-once animation-delay-100">
                Start Free Trial
                <span className="inline-block ml-2 group-hover:animate-bounce">🚀</span>
              </button>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="bg-white/80 backdrop-blur-sm border border-white/20 rounded-xl p-4 transform transition-all duration-500 hover:scale-105 hover:shadow-lg"
                  data-aos="fade-up"
                  data-aos-delay={index * 100 + 500}
                >
                  <div className="text-blue-600 mb-2 flex justify-center animate-pulse">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-gray-900 mb-1 animate-count-up" data-target={stat.number}>
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500">
              {[
                { icon: CheckCircle, text: "No Setup Fees" },
                { icon: CheckCircle, text: "30-Day Free Trial" },
                { icon: CheckCircle, text: "24/7 Support" }
              ].map((item, index) => (
                <div 
                  key={index}
                  className="flex items-center transform transition-all duration-500 hover:text-green-600"
                  data-aos="fade-up"
                  data-aos-delay={index * 100 + 900}
                >
                  <item.icon className="h-4 w-4 mr-2 text-green-500 animate-pulse" />
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Value Propositions */}
      <section className="py-16 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4 bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent"
            data-aos="fade-up"
          >
            Key Value Propositions
          </h2>
          <div 
            className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-12 rounded-full"
            data-aos="fade-up"
            data-aos-delay="100"
          ></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {valuePropositions.map((prop, index) => (
              <div 
                key={index} 
                className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:border-blue-300 cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={index * 100}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${prop.color} p-3 text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {prop.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {prop.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {prop.description}
                </p>
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight className="h-4 w-4 text-blue-600 animate-bounce-x" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Fielduo */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4 bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent"
            data-aos="fade-up"
          >
            Why Choose Fielduo?
          </h2>
          <div 
            className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-12 rounded-full"
            data-aos="fade-up"
            data-aos-delay="100"
          ></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseFielduo.map((feature, index) => (
              <div 
                key={index} 
                className="group bg-white/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                data-aos="fade-up"
                data-aos-delay={feature.delay}
              >
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 p-2 text-white mr-3 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-8 bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent"
            data-aos="fade-up"
          >
            Industries We Serve
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {industries.map((industry, index) => (
              <div 
                key={index} 
                className="group bg-gradient-to-r from-gray-100 to-blue-50 hover:from-blue-100 hover:to-indigo-100 text-center py-4 px-3 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={index * 50}
              >
                <span className="text-gray-700 group-hover:text-blue-700 font-medium text-sm transition-colors">
                  {industry}
                </span>
              </div>
            ))}
          </div>

          <div 
            className="text-center mb-8"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <button className="group bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl text-sm font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
              Click to see All Industries 
              <ArrowRight className="inline ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </div>

          <div 
            className="text-center bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all duration-300"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Beyond the Basics — Fielduo Powers 40+ Specialized Trades
            </h3>
            <p className="text-gray-600 max-w-3xl mx-auto">
              From janitorial services to pool maintenance, landscaping to locksmiths, 
              we tailor smart solutions for every field force.
            </p>
          </div>
        </div>
      </section>

      {/* Fielduo vs Competitors */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4 bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent"
            data-aos="fade-up"
          >
            Fielduo vs Competitors
          </h2>
          <div 
            className="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-12 rounded-full"
            data-aos="fade-up"
            data-aos-delay="100"
          ></div>
          
          <div 
            className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-shadow duration-500"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Differentiator</th>
                    <th className="px-6 py-4 text-left font-semibold">Fielduo Advantage</th>
                    <th className="px-6 py-4 text-left font-semibold">Competitors</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {competitorsData.map((row, index) => (
                    <tr 
                      key={index} 
                      className={`${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50 transition-colors duration-200`}
                      data-aos="fade-right"
                      data-aos-delay={index * 100}
                    >
                      <td className="px-6 py-4 font-medium text-gray-900">{row.differentiator}</td>
                      <td className="px-6 py-4 text-blue-600 font-medium">{row.fielduo}</td>
                      <td className="px-6 py-4 text-gray-600">{row.competitors}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent"
            data-aos="fade-up"
          >
            Frequently Asked Questions
          </h2>
          <p 
            className="text-gray-600 mb-8 text-lg"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Have questions? Check our comprehensive FAQs.
          </p>
          <button 
            className="group bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-xl font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            View FAQs
            <ArrowRight className="inline ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
          </button>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 
            className="text-3xl md:text-4xl font-bold text-white mb-6"
            data-aos="fade-up"
          >
            Ready to Transform Your Business?
          </h2>
          <p 
            className="text-gray-300 text-lg mb-8"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Join thousands of service businesses already using Fielduo to streamline operations and boost revenue.
          </p>
          <div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <button className="group bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-medium hover:from-blue-500 hover:to-indigo-500 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
              Start Your Free Trial Today
              <span className="inline-block ml-2 group-hover:animate-bounce">🚀</span>
            </button>
            <button className="group border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105">
              Schedule a Demo
              <ArrowRight className="inline ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        
        @keyframes float {
          0% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(10deg);
          }
          100% {
            transform: translateY(0) rotate(0deg);
          }
        }
        
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-up {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
        
        @keyframes expand {
          0% {
            width: 0;
          }
          100% {
            width: 6rem;
          }
        }
        
        @keyframes tada {
          0% {
            transform: scale(1);
          }
          10%, 20% {
            transform: scale(0.9) rotate(-3deg);
          }
          30%, 50%, 70%, 90% {
            transform: scale(1.1) rotate(3deg);
          }
          40%, 60%, 80% {
            transform: scale(1.1) rotate(-3deg);
          }
          100% {
            transform: scale(1) rotate(0);
          }
        }
        
        @keyframes bounce-x {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(5px);
          }
        }
        
        @keyframes card-float {
          0% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
          100% {
            transform: translateY(0);
          }
        }
        
        @keyframes icon-bounce {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }
        
        @keyframes icon-spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        
        @keyframes stat-in {
          0% {
            opacity: 0;
            transform: scale(0.5);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes count-up {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes pulse-once {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
          }
        }
        
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes table-float {
          0% {
            transform: translateY(20px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes row-fade {
          0% {
            opacity: 0;
            transform: translateX(-20px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes highlight {
          0% {
            background-color: transparent;
          }
          50% {
            background-color: rgba(59, 130, 246, 0.1);
          }
          100% {
            background-color: transparent;
          }
        }
        
        @keyframes cta-pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(59, 130, 246, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        
        .animate-expand {
          animation: expand 1s ease-out forwards;
        }
        
        .animate-tada {
          animation: tada 1s ease;
        }
        
        .animate-bounce-x {
          animation: bounce-x 1s infinite;
        }
        
        .animate-card-float {
          animation: card-float 3s ease-in-out infinite;
        }
        
        .animate-icon-bounce {
          animation: icon-bounce 2s infinite;
        }
        
        .animate-icon-spin {
          animation: icon-spin 1s linear;
        }
        
        .animate-stat-in {
          animation: stat-in 0.5s ease-out forwards;
        }
        
        .animate-count-up {
          animation: count-up 2s forwards;
        }
        
        .animate-pulse-once {
          animation: pulse-once 0.5s ease-in-out;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 2s infinite;
        }
        
        .animate-table-float {
          animation: table-float 0.8s ease-out forwards;
        }
        
        .animate-row-fade {
          animation: row-fade 0.5s ease-out forwards;
        }
        
        .animate-highlight {
          animation: highlight 2s ease-in-out infinite;
        }
        
        .animate-cta-pulse {
          animation: cta-pulse 2s infinite;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animation-delay-300 {
          animation-delay: 0.3s;
        }
        
        .animation-delay-500 {
          animation-delay: 0.5s;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .hover\:animate-tada:hover {
          animation: tada 1s ease;
        }
        
        .hover\:animate-ping:hover {
          animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default HeroSection;