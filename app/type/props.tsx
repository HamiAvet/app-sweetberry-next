/**
 * Props type definition for the application components
**/

// Props type definition for the Navbar component
export type NavbarProps = {
    // Indicates whether the navbar menu is currently open
    isMenuOpen: boolean;
    
    // Callback function to toggle the navbar menu state
    menuToggleCallback: (isMenuOpen: boolean) => void;
};