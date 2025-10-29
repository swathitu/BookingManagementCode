import { useCallback } from "react";

function Logout({ title }) {
    const logout = useCallback(() => {
        const redirectURL = "/__catalyst/auth/login";
        window.catalyst.auth.signOut(redirectURL);
    }, []);

    return (
        <button
            onClick={logout}
            className="bg-red-600 text-white py-2 px-4 rounded-lg shadow-md hover:bg-red-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
            {title}
        </button>
    );
}

export default Logout;