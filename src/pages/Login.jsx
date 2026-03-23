import { GoogleAuthProvider } from 'firebase/auth';
import React, { use } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';

const googleProvider = new GoogleAuthProvider();

const Login = () => {

    const { signInPopUp, signInUser } = use(AuthContext);
    const navigate = useNavigate()

    const handleLoginUser = e => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        signInUser(email, password)
            .then(res => {
                toast.success('Login successful')
            }).catch(err => {
                if (err.code === 'auth/invalid-credential') {
                    toast.error('Your credentials are invalid');
                }
            })
    }

    const handleGoogleLogin = () => {
        signInPopUp(googleProvider)
            .then(res => {
                toast.success('Sign in with google successful');
                navigate('/services');
            }).catch(err => {
                toast.error(err.code)
            })
    }

    return (
        <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

            {/* LEFT SIDE (IMAGE / BRANDING) */}
            <div className="hidden lg:block relative">
                <img
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa"
                    className="w-full h-full object-cover"
                    alt=""
                />
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="absolute bottom-10 left-10 text-white max-w-md">
                    <h1 className="text-4xl font-bold mb-4">
                        Welcome Back to <span className="text-secondary">Nestora</span>
                    </h1>
                    <p className="text-lg opacity-90">
                        Discover premium residential homes and manage your property journey effortlessly.
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-center bg-gray-50 px-4">

                <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                    <div className="text-center mb-6">
                        <h2 className="text-3xl font-bold text-gray-800">
                            Login to Your Account
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Enter your credentials to continue
                        </p>
                    </div>

                    <form onSubmit={handleLoginUser} className="space-y-4">

                        {/* Email */}
                        <div>
                            <label className="label">
                                <span className="label-text font-medium">Email Address</span>
                            </label>
                            <input
                                name='email'
                                type="email"
                                placeholder="example@email.com"
                                className="input input-bordered w-full"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="label">
                                <span className="label-text font-medium">Password</span>
                            </label>
                            <input
                                name='password'
                                type="password"
                                placeholder="••••••••"
                                className="input input-bordered w-full"
                            />
                        </div>

                        {/* Forgot */}
                        <div className="text-right">
                            <a href="#" className="text-sm text-primary hover:underline">
                                Forgot Password?
                            </a>
                        </div>

                        {/* Button */}
                        <button type='submit' className="w-full cursor-pointer py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition">
                            Login
                        </button>

                    </form>

                    {/* Divider */}
                    <div className="divider my-6">OR</div>

                    {/* Social Login */}
                    <button onClick={handleGoogleLogin} className="w-full flex gap-2 justify-center items-center py-3 border rounded-xl font-medium hover:bg-gray-100 transition">
                        <FcGoogle size={20} />
                        Continue with Google
                    </button>

                    {/* Signup */}
                    <p className="text-center text-sm text-gray-600 mt-6">
                        Don’t have an account?{" "}
                        <Link to="/register" className="text-primary font-semibold hover:underline">
                            Register
                        </Link>
                    </p>

                </div>
            </div>

        </section>
    );
};

export default Login;