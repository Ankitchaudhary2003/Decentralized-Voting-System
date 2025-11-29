import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { UserPlus, AlertCircle, CheckCircle, Copy } from 'lucide-react';
import { toast } from 'react-toastify';
import Header from '../components/Header';
import Footer from '../components/Footer';

const registrationSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  voterId: z.string().min(1, 'Voter ID is required'),
  electionId: z.string().min(1, 'Please select an election'),
});

type RegistrationFormData = z.infer<typeof registrationSchema>;

export default function Registration() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedToken, setGeneratedToken] = useState<string>('');
  const [registrationComplete, setRegistrationComplete] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
  });

  const onSubmit = async (data: RegistrationFormData) => {
    setIsSubmitting(true);
    try {
      // Simulate API call to generate token
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate mock token
      const token = `AVT_${Math.random().toString(36).substr(2, 32).toUpperCase()}`;
      setGeneratedToken(token);
      setRegistrationComplete(true);
      
      toast.success('Registration successful! Your voting token has been generated.');
    } catch (error) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToken = () => {
    navigator.clipboard.writeText(generatedToken);
    toast.success('Token copied to clipboard!');
  };

  const startNewRegistration = () => {
    setRegistrationComplete(false);
    setGeneratedToken('');
    reset();
  };

  if (registrationComplete) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Registration Complete!
            </h1>
            <p className="text-lg text-gray-600">
              Your voting token has been generated. Please save it securely.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Voting Token</h2>
            
            <div className="bg-gray-50 border border-gray-200 rounded-md p-4 mb-4">
              <div className="flex items-center justify-between">
                <code className="text-sm font-mono text-gray-900 break-all">
                  {generatedToken}
                </code>
                <button
                  onClick={copyToken}
                  className="ml-2 p-2 text-gray-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
                  title="Copy token"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mb-6">
              <div className="flex items-start space-x-2">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h3 className="text-yellow-800 font-medium">Important Instructions</h3>
                  <ul className="text-yellow-700 text-sm mt-2 space-y-1">
                    <li>• Save this token securely - it cannot be recovered if lost</li>
                    <li>• This token can only be used once for voting</li>
                    <li>• Do not share your token with anyone</li>
                    <li>• The token will expire after the election period</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => window.location.href = '/vote'}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                Proceed to Vote
              </button>
              <button
                onClick={startNewRegistration}
                className="flex-1 bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
              >
                Register Another Voter
              </button>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <UserPlus className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Voter Registration
          </h1>
          <p className="text-lg text-gray-600">
            Register to receive your anonymous voting token
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                <input
                  {...register('firstName')}
                  type="text"
                  id="firstName"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your first name"
                />
                {errors.firstName && (
                  <div className="mt-1 flex items-center space-x-1 text-red-600">
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-sm">{errors.firstName.message}</span>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                <input
                  {...register('lastName')}
                  type="text"
                  id="lastName"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your last name"
                />
                {errors.lastName && (
                  <div className="mt-1 flex items-center space-x-1 text-red-600">
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-sm">{errors.lastName.message}</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                {...register('email')}
                type="email"
                id="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter your email address"
              />
              {errors.email && (
                <div className="mt-1 flex items-center space-x-1 text-red-600">
                  <AlertCircle className="h-4 w-4" />
                  <span className="text-sm">{errors.email.message}</span>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="voterId" className="block text-sm font-medium text-gray-700 mb-2">
                Voter ID
              </label>
              <input
                {...register('voterId')}
                type="text"
                id="voterId"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter your voter ID"
              />
              {errors.voterId && (
                <div className="mt-1 flex items-center space-x-1 text-red-600">
                  <AlertCircle className="h-4 w-4" />
                  <span className="text-sm">{errors.voterId.message}</span>
                </div>
              )}
            </div>

            <div>
              <label htmlFor="electionId" className="block text-sm font-medium text-gray-700 mb-2">
                Election
              </label>
              <select
                {...register('electionId')}
                id="electionId"
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select an election</option>
                <option value="election-1">City Council Election 2025</option>
                <option value="election-2">Budget Referendum 2025</option>
                <option value="election-3">Environmental Initiative Vote</option>
              </select>
              {errors.electionId && (
                <div className="mt-1 flex items-center space-x-1 text-red-600">
                  <AlertCircle className="h-4 w-4" />
                  <span className="text-sm">{errors.electionId.message}</span>
                </div>
              )}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <h3 className="text-blue-900 font-medium mb-2">Privacy Notice</h3>
              <p className="text-blue-800 text-sm">
                Your personal information is used only for voter eligibility verification. 
                Once your token is generated, your identity is not linked to your votes in any way.
              </p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Generating Token...</span>
                </div>
              ) : (
                'Generate Voting Token'
              )}
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}