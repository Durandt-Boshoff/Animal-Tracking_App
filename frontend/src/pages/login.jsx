import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"

import { supabase } from "../config/supabase";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");

    const navigate = useNavigate()

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        if (!email.trim() || !password) {
            setError("Please enter your email and password.");
            return;
        }

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            return;
        }

        navigate("/home", {replace: true});
    }

    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4 sm:p-8">

            <div className="grid w-full max-w-6xl min-h-175 overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-2">

                {/* Left Section */}
                <section className="relative hidden flex-col items-center justify-center bg-primary/20 p-10 text-center lg:flex">

                </section>

                {/* Right Section */}
                <section className="flex items-center justify-center p-6 sm:p-10 lg:p-14">

                    <div className="w-full max-w-md">

                        <h2 className="text-3xl font-semibold text-text">
                            Welcome Back
                        </h2>

                        <p className="mt-2 text-sm text-text">
                            Log in to your account and continue where you left off.
                        </p>

                        <form
                            onSubmit={handleSubmit}
                            className="mt-8 flex flex-col gap-5"
                        >

                            {/* Email */}
                            <div className="flex flex-col gap-2">
                                <label
                                    htmlFor="email"
                                    className="text-sm font-medium text-text"
                                >
                                    Email Address
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    autoComplete="email"
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="Enter your email"
                                    className="w-full rounded-xl border border-primary/30 bg-white px-4 py-3 text-sm text-text outline-none transition-colors focus:border-primary"
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className="flex flex-col gap-2">
                                <label
                                    htmlFor="password"
                                    className="text-sm font-medium text-text"
                                >
                                    Password
                                </label>

                                <div className="flex items-center rounded-xl border border-primary/30 bg-white pr-4 focus-within:border-primary">

                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        autoComplete="current-password"
                                        onChange={(event) => setPassword(event.target.value)}
                                        placeholder="Enter your password"
                                        className="w-full bg-transparent px-4 py-3 text-sm text-text outline-none"
                                        required
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="text-sm text-text"
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>

                                </div>
                            </div>

                            {/* Validation Messages */}
                            {error && (
                                <p className="text-sm text-red-600">
                                    {error}
                                </p>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                className="mt-2 rounded-xl bg-primary px-4 py-3 font-medium text-white transition-colors hover:bg-secondary"
                            >
                                Log In
                            </button>

                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-sm text-text">
                                Don't have an account?{" "}

                                <Link
                                    to="/signup"
                                    className="font-semibold text-text transition-colors hover:text-secondary"
                                >
                                    Create Account
                                </Link>
                            </p>
                        </div>

                    </div>

                </section>

            </div>
        </div>
    )
}

export default Login;