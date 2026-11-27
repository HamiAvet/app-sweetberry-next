// Import next server response module
import { NextResponse } from "next/server";

// Import the verifyUserSession function from sessionUtils
import { verifyUserSession } from "@/app/lib/sessionUtils";

// Define the GET handler for the sessionProvider route
export async function GET() {
    // Attempt to verify the user session existence
    try {
        // Verify the user session by calling the verifyUserSession function
        const session = await verifyUserSession();
        
        // If no session is found, return a response indicating no session exists
        if (session === false) {
            // Return a response indicating no session exists
            return NextResponse.json({ isLoggedIn: false }, { status: 200 });
        }

        // Return a response indicating a valid session exists
        return NextResponse.json({ isLoggedIn: true }, { status: 201 });
    } catch (error) {
        // Log the error for debugging purposes
        return NextResponse.json({ error: "Invalid session" }, { status: 401 });
    }
}