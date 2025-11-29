import React, { useState } from 'react';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TokenInput from '../components/TokenInput';
import VotingInterface from '../components/VotingInterface';

export default function Vote() {
  const [currentStep, setCurrentStep] = useState<'token' | 'voting' | 'complete'>('token');
  const [validatedToken, setValidatedToken] = useState<string>('');

  const handleTokenSubmit = (token: string) => {
    setValidatedToken(token);
    setCurrentStep('voting');
  };

  const handleVoteComplete = () => {
    setCurrentStep('complete');
  };

  const resetVoting = () => {
    setCurrentStep('token');
    setValidatedToken('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            <div className={`flex items-center space-x-2 ${
              currentStep === 'token' ? 'text-blue-600' : 'text-green-600'
            }`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep === 'token' ? 'bg-blue-600 text-white' : 'bg-green-600 text-white'
              }`}>
                {currentStep === 'token' ? '1' : <CheckCircle className="h-5 w-5" />}
              </div>
              <span className="font-medium">Token Verification</span>
            </div>
            
            <div className="w-16 h-0.5 bg-gray-300"></div>
            
            <div className={`flex items-center space-x-2 ${
              currentStep === 'voting' ? 'text-blue-600' : 
              currentStep === 'complete' ? 'text-green-600' : 'text-gray-400'
            }`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep === 'voting' ? 'bg-blue-600 text-white' : 
                currentStep === 'complete' ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                {currentStep === 'complete' ? <CheckCircle className="h-5 w-5" /> : '2'}
              </div>
              <span className="font-medium">Cast Vote</span>
            </div>
            
            <div className="w-16 h-0.5 bg-gray-300"></div>
            
            <div className={`flex items-center space-x-2 ${
              currentStep === 'complete' ? 'text-green-600' : 'text-gray-400'
            }`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep === 'complete' ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                {currentStep === 'complete' ? <CheckCircle className="h-5 w-5" /> : '3'}
              </div>
              <span className="font-medium">Complete</span>
            </div>
          </div>
        </div>

        {/* Step Content */}
        {currentStep === 'token' && (
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Enter Your Voting Token
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Please enter the unique voting token you received. This token will be used to generate 
              an anonymous wallet for secure voting.
            </p>
            <TokenInput onTokenSubmit={handleTokenSubmit} />
          </div>
        )}

        {currentStep === 'voting' && (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Cast Your Anonymous Vote
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Your anonymous wallet has been generated. Select your choices for each proposal below.
              </p>
            </div>
            <VotingInterface token={validatedToken} onVoteComplete={handleVoteComplete} />
          </div>
        )}

        {currentStep === 'complete' && (
          <div className="text-center">
            <div className="max-w-2xl mx-auto">
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Vote Successfully Submitted!
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Your anonymous vote has been recorded on the blockchain. Your ephemeral wallet 
                has been permanently destroyed to ensure complete privacy.
              </p>
              
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
                <h3 className="text-lg font-semibold text-green-800 mb-2">
                  Privacy Confirmed
                </h3>
                <p className="text-green-700">
                  Your private key has been overwritten and destroyed. There is no way to trace 
                  this vote back to you, ensuring complete anonymity.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/results"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  View Results
                </Link>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}