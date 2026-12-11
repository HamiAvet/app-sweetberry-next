"use client";

import { useState, useEffect, createContext } from "react";
import { usePathname } from "next/navigation";

import type { SessionProviderProps } from "@/app/type/props";

export const SessionContext = createContext<SessionProviderProps | null>(null);

export default function SessionProvider({ children }: { children: React.ReactNode }) {
  // Logic for managing user session can be added here
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const currentPath = usePathname();

  // Effect to check the user's session status on component mount
    useEffect(() => {
        // Fetch the session status from the sessionProvider API
        const fetchSessionStatus = async () => {
            // Fetch the session status from the API and update the state accordingly
            try {
                // Make a request to the sessionProvider API to check if the user is logged in
                const response = await fetch("/api/sessionProvider");

                // Parse the response as JSON to extract the session status
                const data = await response.json();

                // Verify if the user is logged in based on the response data
                if (data.isLoggedIn === true) {
                    // User is logged in, update the state accordingly
                    setIsLoggedIn(true);
                } else {
                    // User is not logged in, update the state accordingly
                    setIsLoggedIn(false);
                }
            } catch (error) {
                // Log any errors encountered while fetching the session status
                console.error(error);
            } finally {
                // Mark that the session check has been completed even if an error occurred
                setIsChecked(true);
            }
        };

        // Call the function to fetch the session status immediately after defining it
        fetchSessionStatus();
    }, [currentPath]/* Maybe it needs some dependencies like currentPath or isLoggedIn. */);

    // Render the children after the session check has been completed
    return (
        <SessionContext.Provider value={{isLoggedIn, setIsLoggedIn, isChecked, setIsChecked}}>
        {children}
        </SessionContext.Provider>
    );
}