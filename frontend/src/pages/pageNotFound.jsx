import { Link } from "react-router-dom";

export default function PageNotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background text-text">
            <h1 className="text-4xl font-bold mb-4">404</h1>
            <p className="text-lg mb-6">Page not found. Either it doesn't exist or the page is still being coded.</p>
            <Link
                to="/login"
                className="bg-primary text-background hover:bg-hover hover:text-text transition-colors py-2 px-4 rounded-lg"
            >
                Go back to the Login Page?
            </Link>
        </div>
    );
}