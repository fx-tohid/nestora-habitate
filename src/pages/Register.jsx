import React, { use, useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import { toast } from 'react-toastify';
import { GoogleAuthProvider } from 'firebase/auth';

const googleProvider = new GoogleAuthProvider()

const Register = () => {
    // states
    const [error, setError] = useState('');
    // const [successMessage, setSuccessMessage] = useState(false)
    const { signUpUser, signInPopUp } = use(AuthContext)

    const navigate = useNavigate()

    const handleRegister = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const pass = form.pass.value;
        const confirmPass = form.confirmPass.value;
        const isChecked = form.checkConditions.checked;
        // console.log({ name, email, pass, confirmPass, isChecked })
        setError('');

        // setSuccessMessage(false);

        // if (successMessage) {
        //     toast.success('Sign up successful')
        // }

        if (pass !== confirmPass) {
            setError("Password doesn't match");
            return;
        } else if (!email) {
            setError('Email is blank!');
            return;
        } else if (!pass) {
            setError('Password is blank');
            return;
        } else if (!name) {
            setError("Your name is missing");
            return;
        } else if (!isChecked) {
            setError("Please accept our terms and conditions");
            return;
        } else if (pass <= 6 || confirmPass <= 6) {
            setError("Your password is less than six characters");
            return;
        }

        signUpUser(email, pass)
            .then(res => {
                toast.success('sign up successful');
                // setSuccessMessage(true);
                navigate('/')
            }).catch(err => {
                // alert(err.message);
                // setError(err.message)
                if (err.code === 'auth/email-already-in-use') {
                    return setError("The email is already in use")
                }
                // setSuccessMessage(false);
            })
    }

    const handleGoogleLogin = () => {
        signInPopUp(googleProvider)
            .then(res => {
                // console.log(res);
                toast.success('Sign up with google successful')
                navigate('/');
            }).catch(err => {
                // console.log(err);
                toast.error(err.code)
            })
    }

    return (
        <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

            {/* LEFT SIDE (IMAGE / BRANDING) */}
            <div className="hidden lg:block relative">
                <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                    className="w-full h-full object-cover"
                    alt=""
                />
                <div className="absolute inset-0 bg-black/60"></div>

                <div className="absolute bottom-10 left-10 text-white max-w-md">
                    <h1 className="text-4xl font-bold mb-4">
                        Start Your Journey with <span className="text-primary">Nestora</span>
                    </h1>
                    <p className="text-lg opacity-90">
                        Create an account to explore premium homes and manage your property listings.
                    </p>
                </div>
            </div>

            {/* RIGHT SIDE (FORM) */}
            <div className="flex items-center justify-center bg-gray-50 px-4">

                <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                    {/* Title */}
                    <div className="text-center mb-6">
                        <h2 className="text-3xl font-bold text-gray-800">
                            Create an Account
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Join us and find your dream home
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleRegister} className="space-y-4">

                        {/* Name */}
                        <div>
                            <label className="label">
                                <span className="label-text font-medium">Full Name</span>
                            </label>
                            <input
                                name='name'
                                type="text"
                                placeholder="John Doe"
                                className="input input-bordered w-full"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="label">
                                <span className="label-text font-medium">Email Address</span>
                            </label>
                            <input
                                name="email"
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
                                name="pass"
                                type="password"
                                placeholder="••••••••"
                                className="input input-bordered w-full"
                            />
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="label">
                                <span className="label-text font-medium">Confirm Password</span>
                            </label>
                            <input
                                name='confirmPass'
                                type="password"
                                placeholder="••••••••"
                                className="input input-bordered w-full"
                            />
                        </div>

                        <div className='text-red-500 font-medium text-sm'>
                            {error}
                            {/* boom */}
                        </div>

                        {/* Terms */}
                        <div className="flex items-center gap-2 text-sm">
                            <input name='checkConditions' type="checkbox" className="checkbox checkbox-primary" />
                            <p>
                                I agree to the{" "}
                                <a href="#" className="text-primary hover:underline">
                                    Terms & Conditions
                                </a>
                            </p>
                        </div>

                        {/* Button */}
                        <button type='submit' className="w-full py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition">
                            Create Account
                        </button>

                    </form>

                    {/* Divider */}
                    <div className="divider my-6">OR</div>

                    {/* Social */}
                    <button onClick={handleGoogleLogin} className="w-full flex gap-2 justify-center items-center py-3 border rounded-xl font-medium hover:bg-gray-100 transition">
                        <FcGoogle size={20} />
                        Continue with Google
                    </button>

                    {/* Login Redirect */}
                    <p className="text-center text-sm text-gray-600 mt-6">
                        Already have an account?{" "}
                        <Link to="/login" className="text-primary font-semibold hover:underline">
                            Login
                        </Link>
                    </p>

                </div>
            </div>

        </section>
    );
};

export default Register;