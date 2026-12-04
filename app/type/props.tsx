/**
 * Props type definition for the application components
**/
import { Dispatch, SetStateAction } from "react";

// Props type definition for the Navbar component
export type NavbarProps = {
    // Indicates whether the navbar menu is currently open
    isMenuOpen: boolean;
    
    // Callback function to toggle the navbar menu state
    menuToggleCallback: (isMenuOpen: boolean) => void;
};

// Props type definition for the SessionProvider component
export type SessionProviderProps = {
    // Indicates whether the user is logged in
    isLoggedIn: boolean;
    setIsLoggedIn: Dispatch<SetStateAction<boolean>>;

    // Indicates whether the session check has been completed
    isChecked: boolean;
    setIsChecked: Dispatch<SetStateAction<boolean>>;
};