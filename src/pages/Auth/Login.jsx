
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      // Handle login logic here
      console.log('Login attempt:', { email, password });
    }, 1500);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Hero Image */}
      <div className="hidden lg:flex lg:w-2/5 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://readdy.ai/api/search-image?query=stunning%20warm%20golden%20hour%20landscape%20photograph%20showing%20an%20open%20road%20winding%20through%20scenic%20mountains%20and%20desert%20terrain%2C%20warm%20color%20grading%20with%20golden%20sunlight%2C%20cinematic%20composition%2C%20professional%20travel%20photography%2C%20vast%20open%20sky%2C%20dramatic%20lighting%2C%20peaceful%20and%20adventurous%20atmosphere%2C%20natural%20lighting%2C%20authentic%20travel%20imagery&width=800&height=1200&seq=login-hero&orientation=portrait')`
          }}
        >
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        {/* Overlay Content */}
        <div className="relative z-10 flex flex-col justify-end p-12 text-white">
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Your Next Adventure Awaits
          </h2>
          <p className="text-lg opacity-90" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Join thousands of travelers discovering hidden gems and creating unforgettable memories.
          </p>
        </div>
      </div>

      {/* Mobile Hero Image */}
      <div className="lg:hidden w-full h-32 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://readdy.ai/api/search-image?query=stunning%20warm%20golden%20hour%20landscape%20photograph%20showing%20an%20open%20road%20winding%20through%20scenic%20mountains%20and%20desert%20terrain%2C%20warm%20color%20grading%20with%20golden%20sunlight%2C%20cinematic%20composition%2C%20professional%20travel%20photography%2C%20vast%20open%20sky%2C%20dramatic%20lighting%2C%20peaceful%20and%20adventurous%20atmosphere%2C%20natural%20lighting%2C%20authentic%20travel%20imagery&width=800&height=400&seq=login-mobile-hero&orientation=landscape')`
          }}
        >
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-3/5 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="mb-8">
            <Link to="/" className="inline-block">
              <div className="text-3xl lg:text-4xl font-bold text-[#2B5D7A]" style={{ fontFamily: 'Pacifico, serif' }}>
                RoadDoggs
              </div>
            </Link>
          </div>

          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-2xl lg:text-3xl font-semibold text-[#2B5D7A] mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Welcome Back
            </h1>
            <p className="text-gray-600" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Continue planning your next adventure
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#2B5D7A] mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-4 py-3 border border-[#2B5D7A] rounded focus:outline-none focus:border-[#4A90A4] focus:border-2 transition-all duration-200"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[#2B5D7A] mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 pr-12 border border-[#2B5D7A] rounded focus:outline-none focus:border-[#4A90A4] focus:border-2 transition-all duration-200"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 flex items-center justify-center text-gray-500 hover:text-[#4A90A4] transition-colors duration-200 cursor-pointer"
                >
                  <i className={`ri-${showPassword ? 'eye-off' : 'eye'}-line text-lg`}></i>
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-[#4A90A4] border-[#2B5D7A] rounded focus:ring-[#4A90A4] focus:ring-2"
                />
                <span className="ml-2 text-sm text-gray-600" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  Remember me
                </span>
              </label>
              <Link 
                to="/forgot-password" 
                className="text-sm text-[#4A90A4] hover:text-[#2B5D7A] transition-colors duration-200 cursor-pointer"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
              >
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#4A90A4] text-white py-3 rounded-lg font-semibold hover:bg-[#2B5D7A] transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none whitespace-nowrap cursor-pointer"
              style={{ fontFamily: 'Open Sans, sans-serif' }}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Signing In...
                </div>
              ) : (
                'Sign In'
              )}
            </button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  Or continue with
                </span>
              </div>
            </div>

            {/* Social Login Buttons */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
              >
                <i className="ri-google-fill text-xl text-red-500 mr-2"></i>
                <span className="text-sm font-medium text-gray-700" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  Google
                </span>
              </button>
              <button
                type="button"
                className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
              >
                <i className="ri-facebook-fill text-xl text-blue-600 mr-2"></i>
                <span className="text-sm font-medium text-gray-700" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  Facebook
                </span>
              </button>
            </div>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Don't have an account?{' '}
              <Link 
                to="/signup" 
                className="text-[#4A90A4] hover:text-[#2B5D7A] font-semibold transition-colors duration-200 cursor-pointer"
              >
                Sign up for free
              </Link>
            </p>
          </div>

          {/* Terms */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              By signing in, you agree to our{' '}
              <Link to="/terms" className="text-[#4A90A4] hover:text-[#2B5D7A] cursor-pointer">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="text-[#4A90A4] hover:text-[#2B5D7A] cursor-pointer">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
