
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedPreferences, setSelectedPreferences] = useState([]);
  const [passwordStrength, setPasswordStrength] = useState({ score: 0, text: '', color: '' });
  const [emailValid, setEmailValid] = useState(null);
  const [passwordsMatch, setPasswordsMatch] = useState(null);

  const heroImages = [
    {
      url: 'https://readdy.ai/api/search-image?query=stunning%20warm%20golden%20hour%20landscape%20photograph%20showing%20an%20open%20road%20winding%20through%20scenic%20mountains%20and%20desert%20terrain%20at%20sunset%2C%20warm%20color%20grading%20with%20golden%20sunlight%2C%20cinematic%20composition%2C%20professional%20travel%20photography%2C%20vast%20open%20sky%2C%20dramatic%20lighting%2C%20peaceful%20and%20adventurous%20atmosphere%2C%20natural%20lighting%2C%20authentic%20travel%20imagery%2C%20wide%20angle%20view&width=800&height=1200&seq=signup-hero-1&orientation=portrait',
      title: 'Your Next Adventure Awaits',
      subtitle: 'Discover scenic routes and hidden destinations'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=warm%20cozy%20family%20gathering%20around%20campfire%20at%20golden%20hour%2C%20parents%20and%20children%20sitting%20together%2C%20warm%20lighting%20from%20fire%2C%20authentic%20family%20travel%20moments%2C%20natural%20outdoor%20setting%2C%20mountains%20or%20forest%20background%2C%20genuine%20smiles%20and%20connection%2C%20professional%20travel%20photography%2C%20warm%20color%20grading&width=800&height=1200&seq=signup-hero-2&orientation=portrait',
      title: 'Create Family Memories',
      subtitle: 'Plan adventures that bring everyone together'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=group%20of%20diverse%20friends%20examining%20paper%20map%20together%20outdoors%2C%20collaborative%20planning%20moment%2C%20warm%20golden%20hour%20lighting%2C%20authentic%20travel%20photography%2C%20natural%20expressions%20of%20excitement%20and%20planning%2C%20outdoor%20adventure%20setting%2C%20mountains%20or%20scenic%20background%2C%20professional%20travel%20imagery&width=800&height=1200&seq=signup-hero-3&orientation=portrait',
      title: 'Plan Together',
      subtitle: 'Collaborate with friends on epic road trips'
    }
  ];

  const preferences = [
    { id: 'hidden-gems', label: 'Hidden Gems', icon: 'ri-compass-3-line' },
    { id: 'family-adventures', label: 'Family Adventures', icon: 'ri-group-line' },
    { id: 'scenic-routes', label: 'Scenic Routes', icon: 'ri-mountain-line' }
  ];

  // Carousel auto-rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  // Email validation
  useEffect(() => {
    if (formData.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setEmailValid(emailRegex.test(formData.email));
    } else {
      setEmailValid(null);
    }
  }, [formData.email]);

  // Password strength calculation
  useEffect(() => {
    if (formData.password) {
      let score = 0;
      let text = '';
      let color = '';

      if (formData.password.length >= 8) score++;
      if (/[A-Z]/.test(formData.password)) score++;
      if (/[0-9]/.test(formData.password)) score++;
      if (/[^A-Za-z0-9]/.test(formData.password)) score++;

      if (score <= 1) {
        text = 'Weak';
        color = 'bg-red-500';
      } else if (score === 2) {
        text = 'Fair';
        color = 'bg-yellow-500';
      } else if (score === 3) {
        text = 'Good';
        color = 'bg-blue-500';
      } else {
        text = 'Strong';
        color = 'bg-green-500';
      }

      setPasswordStrength({ score, text, color });
    } else {
      setPasswordStrength({ score: 0, text: '', color: '' });
    }
  }, [formData.password]);

  // Password match validation
  useEffect(() => {
    if (formData.confirmPassword) {
      setPasswordsMatch(formData.password === formData.confirmPassword);
    } else {
      setPasswordsMatch(null);
    }
  }, [formData.password, formData.confirmPassword]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const togglePreference = (prefId) => {
    setSelectedPreferences(prev => 
      prev.includes(prefId) 
        ? prev.filter(id => id !== prefId)
        : [...prev, prefId]
    );
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate signup process
    setTimeout(() => {
      setIsLoading(false);
      console.log('Signup attempt:', { ...formData, preferences: selectedPreferences });
      // Redirect to onboarding after successful signup
      navigate('/onboarding');
    }, 2000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Hero Carousel */}
      <div className="hidden lg:flex lg:w-2/5 relative overflow-hidden">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url('${image.url}')` }}
            >
              <div className="absolute inset-0 bg-black/30"></div>
            </div>
            
            {/* Overlay Content */}
            <div className="relative z-10 flex flex-col justify-end p-12 text-white">
              <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                {image.title}
              </h2>
              <p className="text-lg opacity-90" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                {image.subtitle}
              </p>
            </div>
          </div>
        ))}

        {/* Carousel Indicators */}
        <div className="absolute bottom-6 left-12 flex space-x-2 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 cursor-pointer ${
                index === currentImageIndex ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Mobile Hero Image */}
      <div className="lg:hidden w-full h-32 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${heroImages[currentImageIndex].url}')`
          }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
      </div>

      {/* Right Side - Signup Form */}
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
              Start Your Adventure
            </h1>
            <p className="text-gray-600" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Join thousands of travelers discovering hidden gems and creating unforgettable road trips
            </p>
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name Field */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-[#2B5D7A] mb-2">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                placeholder="Your full name"
                className="w-full px-4 py-3 border border-[#2B5D7A] rounded focus:outline-none focus:border-[#4A90A4] focus:border-2 transition-all duration-200"
                style={{ fontFamily: 'Open Sans, sans-serif' }}
                required
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#2B5D7A] mb-2">
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Email address"
                  className={`w-full px-4 py-3 pr-12 border rounded focus:outline-none focus:border-2 transition-all duration-200 ${
                    emailValid === null ? 'border-[#2B5D7A] focus:border-[#4A90A4]' :
                    emailValid ? 'border-green-500 focus:border-green-500' :
                    'border-red-500 focus:border-red-500'
                  }`}
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                  required
                />
                {emailValid !== null && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 flex items-center justify-center">
                    <i className={`ri-${emailValid ? 'check' : 'close'}-line text-lg ${
                      emailValid ? 'text-green-500' : 'text-red-500'
                    }`}></i>
                  </div>
                )}
              </div>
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
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  placeholder="Password"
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
              
              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="mt-2">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${passwordStrength.color}`}
                        style={{ width: `${(passwordStrength.score / 4) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      {passwordStrength.text}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    At least 8 characters, one uppercase, one number
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#2B5D7A] mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  placeholder="Confirm password"
                  className={`w-full px-4 py-3 pr-12 border rounded focus:outline-none focus:border-2 transition-all duration-200 ${
                    passwordsMatch === null ? 'border-[#2B5D7A] focus:border-[#4A90A4]' :
                    passwordsMatch ? 'border-green-500 focus:border-green-500' :
                    'border-red-500 focus:border-red-500'
                  }`}
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 flex items-center justify-center text-gray-500 hover:text-[#4A90A4] transition-colors duration-200 cursor-pointer"
                >
                  <i className={`ri-${showConfirmPassword ? 'eye-off' : 'eye'}-line text-lg`}></i>
                </button>
              </div>
              {passwordsMatch === false && (
                <p className="text-sm text-red-500 mt-1" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  Passwords don't match
                </p>
              )}
            </div>

            {/* Quick Preferences */}
            <div>
              <label className="block text-sm font-medium text-[#2B5D7A] mb-3">
                What interests you most? (Optional)
              </label>
              <div className="grid grid-cols-1 gap-3">
                {preferences.map((pref) => (
                  <button
                    key={pref.id}
                    type="button"
                    onClick={() => togglePreference(pref.id)}
                    className={`flex items-center justify-center px-4 py-3 border rounded-lg transition-all duration-200 cursor-pointer ${
                      selectedPreferences.includes(pref.id)
                        ? 'bg-[#4A90A4] text-white border-[#4A90A4]'
                        : 'bg-white text-[#2B5D7A] border-[#2B5D7A] hover:bg-gray-50'
                    }`}
                  >
                    <div className="w-5 h-5 flex items-center justify-center mr-3">
                      <i className={`${pref.icon} text-lg`}></i>
                    </div>
                    <span className="font-medium" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      {pref.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Terms Agreement */}
            <div className="flex items-start">
              <input
                type="checkbox"
                id="terms"
                className="w-4 h-4 text-[#4A90A4] border-[#2B5D7A] rounded focus:ring-[#4A90A4] focus:ring-2 mt-1"
                required
              />
              <label htmlFor="terms" className="ml-3 text-sm text-gray-600" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                I agree to the{' '}
                <Link to="/terms" className="text-[#4A90A4] hover:text-[#2B5D7A] cursor-pointer">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-[#4A90A4] hover:text-[#2B5D7A] cursor-pointer">
                  Privacy Policy
                </Link>
              </label>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              disabled={isLoading || !emailValid || !passwordsMatch || passwordStrength.score < 2}
              className="w-full bg-[#4A90A4] text-white py-3 rounded-lg font-semibold hover:bg-[#2B5D7A] transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none whitespace-nowrap cursor-pointer"
              style={{ fontFamily: 'Open Sans, sans-serif' }}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Creating Account...
                </div>
              ) : (
                'Create Account'
              )}
            </button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  Or sign up with
                </span>
              </div>
            </div>

            {/* Social Signup Buttons */}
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

          {/* Login Link */}
          <div className="mt-8 text-center">
            <p className="text-gray-600" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Already have an account?{' '}
              <Link 
                to="/login" 
                className="text-[#4A90A4] hover:text-[#2B5D7A] font-semibold transition-colors duration-200 cursor-pointer"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
