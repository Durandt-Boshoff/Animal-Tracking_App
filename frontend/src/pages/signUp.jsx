import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../config/supabase";

function SignUp() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [error, setError] = useState("");

    const [successMessage, setSuccessMessage] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setSuccessMessage("");

        if (!email.trim() || !password || !confirmPassword) {
            setError("Please fill in all fields")
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters long.")
            return;
        }

        if (password !== confirmPassword) {
            setError("Password does not match.")
            return;
        }

        const { error } = await supabase.auth.signUp({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            return;
        }

        setSuccessMessage("Account created successfully! Please check your email for confirmation.");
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
                            Create Account
                        </h2>

                        <p className="mt-2 text-sm text-text">
                            Join ATA and start tracking your animals.
                        </p>

                        <form 
                            onSubmit={handleSubmit}
                            className="mt-8 flex flex-col gap-5">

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
                                    className="w-full rounded-xl border border-primary/30 bg-white px-4 py-3 text-sm text-text outline-none transition-colors focus:border-primary/80"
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

                            <div className="flex items-center rounded-xl border border-primary bg-white pr-4 focus-within:border-primary/80">
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    autoComplete="new-password"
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

                        {/* Confirm Password */}
                        <div className="flex flex-col gap-2">
                            <label
                                htmlFor="confirmPassword"
                                className="text-sm font-medium text-text"
                            >
                                Confirm Password
                            </label>

                           <div className="flex items-center rounded-xl border border-primary bg-white pr-4 focus-within:border-primary/80">
                                <input
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    value={confirmPassword}
                                    autoComplete="new-password"
                                    onChange={(event) => setConfirmPassword(event.target.value)}
                                    placeholder="Confirm your password"
                                    className="w-full bg-transparent px-4 py-3 text-sm text-text outline-none"
                                   required
                               />

                                <button
                                   type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="text-sm text-text"
                                >
                                    {showConfirmPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                            {error && (
                                <p className="text-sm text-red-600">
                                    {error}
                                </p>
                            )}

                            {successMessage && (
                                <p className="text-sm text-green-700">
                                    {successMessage}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="mt-2 rounded-xl bg-primary px-4 py-3 font-medium text-white transition-colors hover:bg-secondary"
                            >
                                Create Account
                            </button>
                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-sm text-text">
                                Already have an account?{" "}
                                <Link
                                    to="/login"
                                    className="font-semibold text-primary hover:text-primary/80 transition-colors"
                                >
                                    Log In
                                </Link>
                            </p>
                        </div>

                    </div>
                </section>
            </div>
        </div>
    );
}

export default SignUp;