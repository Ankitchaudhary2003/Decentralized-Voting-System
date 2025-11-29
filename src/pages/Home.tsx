import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Users, CheckCircle, ArrowRight, Eye, Trash2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function Home() {
  const features = [
    {
      icon: Shield,
      title: 'Anonymous Voting',
      description: 'Complete voter anonymity through ephemeral wallets and token-based authentication.',
    },
    {
      icon: Lock,
      title: 'Blockchain Security',
      description: 'Immutable vote records on blockchain with cryptographic verification.',
    },
    {
      icon: Eye,
      title: 'Zero Traceability',
      description: 'Private keys are destroyed after voting, ensuring no future tracing is possible.',
    },
    {
      icon: Users,
      title: 'Transparent Results',
      description: 'Public vote tallies while maintaining individual voter privacy.',
    },
  ];

  const howItWorks = [
    {
      step: 1,
      title: 'Token Generation',
      description: 'Eligible voters receive unique signed tokens from the backend system.',
    },
    {
      step: 2,
      title: 'Wallet Creation',
      description: 'Frontend generates ephemeral one-time wallet using the token.',
    },
    {
      step: 3,
      title: 'Anonymous Voting',
      description: 'Smart contract verifies token and records vote without revealing identity.',
    },
    {
      step: 4,
      title: 'Privacy Destruction',
      description: 'Private key is permanently destroyed, leaving no trace of voter identity.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Anonymous Blockchain
                <span className="text-blue-600 block">Voting System</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Secure, transparent, and completely anonymous voting powered by blockchain technology. 
                Your vote matters, your privacy is protected.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/vote"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  Start Voting
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  to="/results"
                  className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  View Results
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Why Choose AnonVote?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Built with cutting-edge blockchain technology to ensure your vote is secure, 
                anonymous, and verifiable.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                    <feature.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                How It Works
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our four-step process ensures complete anonymity while maintaining vote integrity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {howItWorks.map((step, index) => (
                <div key={index} className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full font-bold text-lg mb-4">
                      {step.step}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                  {index < howItWorks.length - 1 && (
                    <div className="hidden lg:block absolute top-6 left-full w-full">
                      <ArrowRight className="h-6 w-6 text-gray-400 mx-auto" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Privacy Guarantee Section */}
        <section className="bg-blue-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
              <div className="text-center mb-8">
                <Trash2 className="h-16 w-16 text-red-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Privacy Guarantee
                </h2>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  After you cast your vote, your ephemeral wallet's private key is permanently destroyed. 
                  This ensures that even we cannot trace your vote back to you, providing complete anonymity.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="p-4">
                  <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900">No Identity Storage</h3>
                  <p className="text-sm text-gray-600">Personal information never stored with votes</p>
                </div>
                <div className="p-4">
                  <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900">Key Destruction</h3>
                  <p className="text-sm text-gray-600">Private keys destroyed after voting</p>
                </div>
                <div className="p-4">
                  <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                  <h3 className="font-semibold text-gray-900">Blockchain Verified</h3>
                  <p className="text-sm text-gray-600">All votes cryptographically verified</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gray-900 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Vote Anonymously?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of voters who trust AnonVote for secure, anonymous, and transparent elections.
            </p>
            <Link
              to="/registration"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-gray-900 bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white transition-colors"
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}