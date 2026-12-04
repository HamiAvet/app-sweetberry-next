"use client";

// Import Next components for routing and images
import Link from "next/link";
import Image from "next/image";

// Import the current pathname from Next.js navigation
import { usePathname } from "next/navigation";

// Import icons from lucide-react
import { Heart } from "lucide-react";

// Import custom types
import type { NavbarProps } from "@/app/type/props";

// React imports hooks
import { useState, useContext } from "react";

// Import the session context to access user session information
import { SessionContext } from "@/app/sessionProvider";

// Import custom hooks
import useLanguage from "@/app/hooks/useLanguage";

// Navbar link component with hover effect
function NavbarLink({ href, children, isMenuOpen, index }: { href: string, children: React.ReactNode, isMenuOpen: boolean, index: number }) {
    // State to track hover status
    const [hovered, setHovered] = useState(false);

    // Render the link with hover effect
return (
        <li
            className={`
                relative cursor-pointer
                lmd:text-xl text-4xl

                transition-[opacity,transform] duration-700 ease-out

                ${isMenuOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }

                lmd:opacity-100 lmd:translate-y-0
            `}
            style={{
                transitionDelay: isMenuOpen ? `${index * 120}ms` : "0ms"
            }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <Link href={href}>{children}</Link>

            <span
                className="absolute -bottom-1 left-0 right-0 h-1 origin-left rounded-full bg-[#DE5260] transition-transform duration-300 ease-in-out"
                style={{
                    transform: hovered ? "scaleX(1)" : "scaleX(0)"
                }}
            />
        </li>
    );
}

// Main Navbar component
export default function Navbar({isMenuOpen, menuToggleCallback }: NavbarProps) {
    // Get the user's language preference
    const language = useLanguage();

    // Get the current pathname to determine active link
    const currentPathname = usePathname();

    const currentSession = useContext(SessionContext);
    if (!currentSession) throw new Error("Session context is not available");

    // Verify if there is an active user session
    const { isLoggedIn, setIsLoggedIn, isChecked, setIsChecked } = currentSession;

    // Effect to check the user's session status on component mount
    /*useEffect(() => {
        // Fetch the session status from the sessionProvider API
        const fetchSessionStatus = async () => {
            // Fetch the session status from the API and update the state accordingly
            try {
                // Make a request to the sessionProvider API to check if the user is logged in
                const response = await fetch("/api/sessionProvider");

                // Parse the response as JSON to extract the session status
                const data = await response.json();

                // Update the state with the session status
                setIsLoggedIn(data.isLoggedIn);
            } catch (error) {
                // Log any errors encountered while fetching the session status
                console.error(error);
            }
        };

        // Call the function to fetch the session status immediately after defining it
        fetchSessionStatus();
    }, [isLoggedIn]);*/

    // Function to toggle the menu open/closed
    const handleMenuToggle = () => menuToggleCallback?.(!isMenuOpen);

    // Function to handle user logout
    const handleLogout = async () => {
        // Attempt to log out the user by calling the logout API
        try {
            // Make a request to the logout API to end the user session
            const response = await fetch("/api/auth/logout", { method: "POST" });

            // Check if the logout was successful and update the state accordingly
            if (response.status === 200) {
                // Successfully logged out, update the state to reflect the user is no longer logged in
                setIsLoggedIn(false);
            }
        } catch (error) {
            // Log any errors encountered while attempting to log out the user
            console.error(error);
        }
    };
    

    // Render the navigation bar
    return <>
        <nav className="absolute w-full bg-[#FBE5E4] border-b border-[#e9bbbbc6] z-10">
            <div className="relative flex justify-between items-center px-4 py-6">
                <a href="/" className="flex flex-row items-center space-x-2 gap-2">
                    <Image src="/images/sweetberry-logo.png" alt="Sweetberry" width={40} height={40} className="h-10 w-10" />
                    <h1 className="text-3xl text-[#0B0001] font-cormorant-garamond xs:block hidden">
                        SWEETBERRY
                    </h1>
                </a>

                <div className={`absolute lmd:static flex items-center justify-center lmd:w-auto w-full lmd:h-auto  left-0 top-22 lmd:overflow-visible  bg-[#FBE5E4] lmd:bg-transparent lmd:opacity-100 transition-height duration-300 ease-in-out ${isMenuOpen ? "h-[calc(100dvh-5.75rem)]" : "h-0"}`}>
                    <ul className={`flex flex-col lmd:flex-row items-center justify-center gap-10 lmd:gap-8 lmd:min-h-0 min-h-[calc(100vh-7rem)] w-full lmd:w-auto py-12 lmd:py-0 text-[#0B0001] font-cormorant-garamond font-medium text-lg transition-all duration-700 ease-out lmd:opacity-100 ${isMenuOpen ? "opacity-100" : "opacity-0"}`} 
                        style={{ transitionDelay: isMenuOpen ? "200ms" : "0ms" }}>
                        <h3 className="lmd:hidden text-sm xs:text-lg xl:text-xl mb-4 font-dm-serif-display text-[#D64C5A] tracking-widest">
                            {language === "fr" ? "Découvrez notre univers" :
                            language === "es" ? "Descubre nuestro universo" :
                            language === "de" ? "Entdecken Sie unser Universum" :
                            language === "it" ? "Scopri il nostro universo" :
                            language === "ru" ? "Исследуйте нашу вселенную" :
                            "Discover our universe"}
                        </h3>
                        <NavbarLink href="#" isMenuOpen={isMenuOpen} index={1}>{
                            language === "fr" ? "Accueil" : 
                            language === "es" ? "Inicio" :
                            language === "de" ? "Startseite" :
                            language === "ru" ? "Главная" : 
                            "Home"}
                        </NavbarLink>
                        <NavbarLink href="#" isMenuOpen={isMenuOpen} index={2}>{
                            language === "fr" ? "Produits" : 
                            language === "es" ? "Productos" : 
                            language === "de" ? "Produkte" :
                            language === "it" ? "Prodotti" :
                            language === "ru" ? "Продукты" :
                            "Products"}
                        </NavbarLink>
                        <NavbarLink href="#" isMenuOpen={isMenuOpen} index={3}>{
                            language === "fr" ? "À propos" : 
                            language === "es" ? "Acerca de" :
                            language === "de" ? "Über uns" :
                            language === "it" ? "Informazioni" :
                            language === "ru" ? "О нас" :
                            "About"}
                        </NavbarLink>
                        <NavbarLink href="#" isMenuOpen={isMenuOpen} index={4}>{
                            language === "fr" ? "Contact" : 
                            language === "es" ? "Contacto" :
                            language === "de" ? "Kontakt" :
                            language === "it" ? "Contatto" :
                            language === "ru" ? "Контакт" :
                            "Contact"}
                        </NavbarLink>
                        {isLoggedIn === true ? (
                            <button onClick={handleLogout}
                                className={`lmd:hidden text-3xl text-center text-white font-bold bg-[#D64C5A] hover:bg-[#D73545] w-[90%] max-w-md py-6 mx-20 rounded-xl cursor-pointer transition-all duration-700 ease-out ${isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                                style={{ transitionDelay: isMenuOpen ? "600ms" : "0ms" }}
                            >{
                                language === "fr" ? "Se déconnecter" :
                                language === "es" ? "Cerrar sesión" :
                                language === "de" ? "Abmelden" :
                                language === "it" ? "Disconnettersi" :
                                language === "ru" ? "Выйти" :
                                "Logout"}
                            </button>
                        ) : isLoggedIn === false && currentPathname !== "/login" ? (
                            <Link href="/login" 
                                className={`lmd:hidden text-3xl text-center text-white font-bold bg-[#D64C5A] hover:bg-[#D73545] w-[90%] max-w-md py-6 mx-20 rounded-xl cursor-pointer transition-all duration-700 ease-out ${isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                                style={{ transitionDelay: isMenuOpen ? "600ms" : "0ms" }}
                            >{
                                language === "fr" ? "Connexion" :
                                language === "es" ? "Iniciar sesión" :
                                language === "de" ? "Anmelden" :
                                language === "it" ? "Accesso" :
                                language === "ru" ? "Войти" :
                                "Login"}
                            </Link>
                        ) : (
                            <Link href="/register" 
                                className={`lmd:hidden text-3xl text-center text-white font-bold bg-[#D64C5A] hover:bg-[#D73545] w-[90%] max-w-md py-6 mx-20 rounded-xl cursor-pointer transition-all duration-700 ease-out ${isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                                style={{ transitionDelay: isMenuOpen ? "600ms" : "0ms" }}
                            >{
                                language === "fr" ? "Inscription" :
                                language === "es" ? "Registrarse" :
                                language === "de" ? "Anmelden" :
                                language === "it" ? "Iscrizione" :
                                language === "ru" ? "Регистрация" :
                                "Sign Up"}
                            </Link>
                        )}
                        <p className={`lmd:hidden flex items-center justify-between gap-2 px-4 text-sm leading-snug text-[#8e8c8c] xs:text-base transition-all duration-700 ease-out ${isMenuOpen ? "opacity-100" : "opacity-0"}`} style={{ transitionDelay: isMenuOpen ? "200ms" : "0ms" }}>
                            {language === "fr" ? "La douceur à chaque instant" :
                            language === "es" ? "La dulzura en cada momento" :
                            language === "de" ? "Die Süße in jedem Moment" :
                            language === "it" ? "La dolcezza in ogni momento" :
                            language === "ru" ? "Сладость в каждом моменте" :
                            "Sweetness in every moment"}
                            <Heart strokeWidth={1}  />
                        </p>
                    </ul>
                    
                </div>
                <div className="flex flex-row items-center space-x-4 gap-2 justify-end">
                    {isLoggedIn === true ? (
                        <button onClick={handleLogout} className="hidden lmd:block bg-[#DE5260] text-white font-bold px-10 py-2 rounded-xl cursor-pointer transition duration-300 ease-in-out hover:bg-[#d73545]">{
                            language === "fr" ? "Se déconnecter" :
                            language === "es" ? "Cerrar sesión" :
                            language === "de" ? "Abmelden" :
                            language === "it" ? "Disconnettersi" :
                            language === "ru" ? "Выйти" :
                            "Logout"}
                        </button>
                    ) : isLoggedIn === false && currentPathname !== "/login" ? (
                        <Link href="/login" className="hidden lmd:block bg-[#DE5260] text-white font-bold px-10 py-2 rounded-xl cursor-pointer transition duration-300 ease-in-out hover:bg-[#d73545]">{
                            language === "fr" ? "Connexion" :
                            language === "es" ? "Iniciar sesión" :
                            language === "de" ? "Anmelden" :
                            language === "it" ? "Accesso" :
                            language === "ru" ? "Войти" :
                            "Login"}
                        </Link>
                    ) : (
                        <Link href="/register" className="hidden lmd:block bg-[#DE5260] text-white font-bold px-10 py-2 rounded-xl cursor-pointer transition duration-300 ease-in-out hover:bg-[#d73545]">{
                            language === "fr" ? "Inscription" :
                            language === "es" ? "Registrarse" :
                            language === "de" ? "Anmelden" :
                            language === "it" ? "Iscrizione" :
                            language === "ru" ? "Регистрация" :
                            "Sign Up"}
                        </Link>
                    )}
                    

                    <button className="relative lmd:hidden cursor-pointer w-8 h-8" onClick={handleMenuToggle}>
                        <div className={`absolute left-0 w-full h-0.5 bg-[#DE5260] transition-all duration-300 ease-in-out ${isMenuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-1"}`}></div>
                        <div className={`absolute top-1/2 left-0 w-full h-0.5 bg-[#DE5260] -translate-y-1/2 transition-all duration-300 ease-in-out ${isMenuOpen ? "opacity-0" : "opacity-100"}`}></div>
                        <div className={`absolute left-0 w-full h-0.5 bg-[#DE5260] transition-all duration-300 ease-in-out ${isMenuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-1"}`}></div>
                    </button>
                </div>
            </div>
        </nav>
    </>
}