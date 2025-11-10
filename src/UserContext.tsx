import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  ReactNode,
} from "react";

// Add this block to declare window.catalyst:
declare global {
  interface Window {
    catalyst?: any;
  }
}

// --- Type definitions ---
interface UserDetails {
  role_details?: {
    role_name?: string;
    name?: string;
  };
  role_identifier?: string;
  role_name?: string;
  role?: string;
  user_role?: string;
  [key: string]: any;
}

interface UserContextProps {
  isAuthenticated: boolean;
  userDetails: UserDetails | null;
  userRole: string;
  authLoading: boolean;
  handleLogout: () => void;
}

// --- Default context value ---
const UserContext = createContext<UserContextProps>({
  isAuthenticated: false,
  userDetails: null,
  userRole: "",
  authLoading: true,
  handleLogout: () => {},
});

// --- Provider ---
export function UserProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [userRole, setUserRole] = useState<string>("");
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  const extractUserRole = useCallback((user: UserDetails): string => {
    const possibleRoles = [
      user?.role_details?.role_name,
      user?.role_details?.name,
      user?.role_identifier,
      user?.role_name,
      user?.role,
      user?.user_role,
    ];
    const match = possibleRoles.find(
      (r) =>
        typeof r === "string" &&
        (r.trim().toLowerCase() === "app user" ||
          r.trim().toLowerCase() === "it team"||
          r.trim().toLowerCase() === "bhagya_s role")
    );
    return match ? (match as string).trim() : "undefined";
  }, []);

  useEffect(() => {
    setAuthLoading(true);
    if (
      !window.catalyst ||
      !window.catalyst.auth ||
      typeof window.catalyst.auth.isUserAuthenticated !== "function"
    ) {
      setAuthLoading(false);
      setIsAuthenticated(false);
      return;
    }

    window.catalyst.auth
      .isUserAuthenticated()
      .then((result: any) => {
        if (result?.content) {
          const user = result.content as UserDetails;
          setUserDetails(user);
          setUserRole(extractUserRole(user));
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
          window.catalyst.auth.signOut(
            window.location.origin + "/__catalyst/auth/login"
          );
        }
      })
      .catch(() => {
        setIsAuthenticated(false);
        window.catalyst.auth.signOut(
          window.location.origin + "/__catalyst/auth/login"
        );
      })
      .finally(() => setAuthLoading(false));
  }, [extractUserRole]);

  const handleLogout = useCallback(() => {
    if (window.catalyst?.auth?.signOut) {
      window.catalyst.auth.signOut(
        window.location.origin + "/__catalyst/auth/login"
      );
    }
    setIsAuthenticated(false);
    setUserDetails(null);
    setUserRole("");
  }, []);

  return (
    <UserContext.Provider
      value={{
        isAuthenticated,
        userDetails,
        userRole,
        authLoading,
        handleLogout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

// --- Hook for consuming the context ---
export function useUser() {
  return useContext(UserContext);
}
