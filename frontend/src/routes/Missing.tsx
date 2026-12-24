import { Link } from "react-router";

export default function Missing() {
    return (
        <>
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <Link to="/" className="text-blue-500 hover:underline">
                Back To Home
            </Link>
        </>
    )
}