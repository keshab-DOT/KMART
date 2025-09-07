import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../../globals/components/navbar/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { register, resetStatus } from '../../../store/authSlice';
import { STATUS } from '../../../globals/status/Status';
import { toast } from 'react-toastify';

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { status } = useSelector((state) => state.auth);

  const [userData, setUserData] = useState({
    username: '',
    email: '',
    password: ''
  });
  
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };
  
  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Clear previous errors
    setPasswordError('');
    
    // Validate password match
    if (userData.password !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }
    
    dispatch(register(userData));
  };

  useEffect(() => {
    if (status === STATUS.SUCCESS) {
      toast.success('Registration successful');
      dispatch(resetStatus())
      navigate('/login');
    }

    if (status === STATUS.ERROR) {
      toast.error('Registration failed');
    }
  }, [status, navigate]);

  return (
    <>
      <Navbar />
      <section className="bg-gray-200 dark:bg-gray-700">
        <div className="flex flex-col items-center justify-center px-6 py-4 mx-auto md:min-h-[80vh] lg:py-0">
          <div className="w-full bg-gray-300 rounded-lg shadow-md border border-gray-100 md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-600 dark:border-gray-500">
            <div className="p-3 space-y-2 md:space-y-3 sm:p-4">
              <h1 className="text-lg font-bold leading-tight tracking-tight text-gray-600 md:text-xl dark:text-white text-center">
                Create Account
              </h1>
              <form className="space-y-2 md:space-y-3" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="username" className="block mb-1 text-xs font-medium text-gray-600 dark:text-white">
                    Username
                  </label>
                  <input 
                    type="text" 
                    name="username" 
                    id="username" 
                    onChange={handleChange} 
                    className="bg-gray-100 border border-gray-300 text-gray-900 text-xs rounded-md focus:ring-gray-500 focus:border-gray-500 block w-full p-1.5 dark:bg-gray-500 dark:border-gray-400 dark:placeholder-gray-300 dark:text-white dark:focus:ring-gray-400 dark:focus:border-gray-400" 
                    placeholder="Enter username" 
                    required 
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block mb-1 text-xs font-medium text-gray-600 dark:text-white">
                    Email
                  </label>
                  <input 
                    type="email" 
                    name="email" 
                    id="email" 
                    onChange={handleChange} 
                    className="bg-gray-100 border border-gray-300 text-gray-900 text-xs rounded-md focus:ring-gray-500 focus:border-gray-500 block w-full p-1.5 dark:bg-gray-500 dark:border-gray-400 dark:placeholder-gray-300 dark:text-white dark:focus:ring-gray-400 dark:focus:border-gray-400" 
                    placeholder="name@example.com" 
                    required 
                  />
                </div>
                <div>
                  <label htmlFor="password" className="block mb-1 text-xs font-medium text-gray-600 dark:text-white">
                    Password
                  </label>
                  <input 
                    type="password" 
                    name="password" 
                    id="password" 
                    onChange={handleChange} 
                    placeholder="••••••••" 
                    className="bg-gray-100 border border-gray-300 text-gray-900 text-xs rounded-md focus:ring-gray-500 focus:border-gray-500 block w-full p-1.5 dark:bg-gray-500 dark:border-gray-400 dark:placeholder-gray-300 dark:text-white dark:focus:ring-gray-400 dark:focus:border-gray-400" 
                    required 
                  />
                </div>
                <div>
                  <label htmlFor="confirm-password" className="block mb-1 text-xs font-medium text-gray-600 dark:text-white">
                    Confirm Password
                  </label>
                  <input 
                    type="password" 
                    name="confirm-password" 
                    id="confirm-password" 
                    value={confirmPassword}
                    onChange={handleConfirmPasswordChange}
                    placeholder="••••••••" 
                    className={`bg-gray-100 border ${passwordError ? 'border-red-500' : 'border-gray-300'} text-gray-900 text-xs rounded-md focus:ring-gray-500 focus:border-gray-500 block w-full p-1.5 dark:bg-gray-500 dark:border-gray-400 dark:placeholder-gray-300 dark:text-white dark:focus:ring-gray-400 dark:focus:border-gray-400`}
                    required 
                  />
                  {passwordError && (
                    <p className="mt-1 text-xs text-red-600">{passwordError}</p>
                  )}
                </div>
                <button 
                  type="submit" 
                  className="w-full text-white bg-gray-500 hover:bg-gray-600 focus:ring-2 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-xs px-3 py-1.5 text-center dark:bg-gray-500 dark:hover:bg-gray-600 dark:focus:ring-gray-400 mt-2"
                  disabled={status === STATUS.LOADING}
                >
                  {status === STATUS.LOADING ? 'Creating...' : 'Register'}
                </button>
                <p className="text-xs text-center font-light text-gray-500 dark:text-gray-300 mt-2">
                  Already have an account? <Link to="/login" className="font-medium text-gray-500 hover:underline dark:text-gray-300">Login</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Register;
