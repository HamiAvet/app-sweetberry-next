// Import next server response module
import { NextResponse } from "next/server";

// import the endUserSession function to handle user logout
import { endUserSession } from "@/app/lib/sessionUtils";

// Handle POST request for user logout
export async function POST() {
    // Attempt to end the user session and return the appropriate response
    try {
        // Call the function to end the user session
        await endUserSession();

        // Return a success response after ending the user session
        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ success: false, message: "Failed to log out", error }, { status: 500 });
    }
}