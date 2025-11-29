import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Key, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';

const tokenSchema = z.object({
  token: z.string()
    .min(5, 'Token is required') // minimum 5 chars
    .regex(/^AVT_[A-Z0-9]{10,32}$/, 'Invalid token format'), // pattern: AVT_ + 10–32 alphanumeric chars
});

type TokenFormData = z.infer<typeof tokenSchema>;

interface TokenInputProps {
  onTokenSubmit: (token: string) => void;
  isLoading?: boolean;
}

const TokenInput: React.FC<TokenInputProps> = ({ onTokenSubmit, isLoading = false }) => {
  const [isValidating, setIsValidating] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TokenFormData>({
    resolver: zodResolver(tokenSchema),
  });

  const onSubmit = async (data: TokenFormData) => {
    setIsValidating(true);
    try {
      // Simulate token validation
      await new Promise(resolve => setTimeout(resolve, 500));
      onTokenSubmit(data.token);
      reset();
    } catch (error) {
      toast.error('Invalid or expired token');
    } finally {
      setIsValidating(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Key className="h-6 w-6 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Enter Voting Token</h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="token" className="block text-sm font-medium text-gray-700 mb-2">
              Voting Token
            </label>
            <input
              {...register('token')}
              type="text"
              id="token"
              placeholder="Enter your unique voting token"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              disabled={isLoading || isValidating}
            />
            {errors.token && (
              <div className="mt-1 flex items-center space-x-1 text-red-600">
                <AlertCircle className="h-4 w-4" />
                <span className="text-sm">{errors.token.message}</span>
              </div>
            )}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
            <p className="text-sm text-blue-800">
              <strong>Privacy Notice:</strong> Your token will be used to generate an anonymous wallet. 
              No personal information is stored or transmitted.
            </p>
          </div>

          <button
            type="submit"
            disabled={isLoading || isValidating}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isValidating ? 'Validating Token...' : 'Continue to Vote'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TokenInput;
