// Import next server response module
import { NextResponse } from "next/server";

// Import getUserByUsername function from userDataUtils module
import { getUserByUsername } from "@/app/lib/userDataUtils";

// Import verifyPassword function from passwordUtils module
import { verifyPassword } from "@/app/lib/passwordUtils";

// Import setUserSession function from sessionUtils module
import { setUserSession } from "@/app/lib/sessionUtils";

// Import the User type from the data module
import type { User } from "@/app/type/data";

// Define the POST request handler for login
export async function POST(request: Request) {
    try {
        // Parse the request body as JSON
        const data = await request.json();

        // Initialize the error object for validation
        const errors = {
            usernameError: "",
            passwordError: ""
        };

        // Get the user's preferred language
        const language = data.language || 'en';

        // Verify the username field
        if (!data.username) {
            // If the username is not provided, set the appropriate error message based on the language
            errors.usernameError = language == "fr" ? "Nom d'utilisateur requis" : 
                                language == "es" ? "Nombre de usuario requerido" : 
                                language == "de" ? "Benutzername erforderlich" :
                                language == "it" ? "Nome utente richiesto" :
                                language == "ru" ? "Имя пользователя обязательно" :
                                "Username is required";
        }

        // Verify the password field
        if (!data.password) {
            // If the password is not provided, set the appropriate error message based on the language
            errors.passwordError = language == "fr" ? "Mot de passe requis" : 
                                language == "es" ? "Contraseña requerida" : 
                                language == "de" ? "Passwort erforderlich" :
                                language == "it" ? "Password richiesta" :
                                language == "ru" ? "Требуется пароль" :
                                "Password is required";
        }

        // If there are validation errors, return a 400 response with the errors
        if (errors.usernameError || errors.passwordError) {
            // Return early if there are validation errors
            return NextResponse.json({ success: false, error: errors }, { status: 400 });
        }

        // Retrieve the user by username from the database
        const result = await getUserByUsername(data.username) as User;

        // Check if the result is an error
        if (result instanceof Error) {
            // Return a 500 response if there is an error retrieving the user
            return NextResponse.json({ success: false, error: result }, { status: 500 });
        }

        // Verify if the user was found or if the password is correct
        if (!result) {
            // If the user is not found, set the appropriate error message based on the language
            errors.usernameError = language == "fr" ? "Utilisateur non trouvé" :
                                language == "es" ? "Usuario no encontrado" :
                                language == "de" ? "Benutzer nicht gefunden" :
                                language == "it" ? "Utente non trovato" :
                                language == "ru" ? "Пользователь не найден" :
                                "User not found";
        } else if (!verifyPassword(data.password, result.password)) {
            // If the password is incorrect, set the appropriate error message based on the language
            errors.passwordError = language == "fr" ? "Mot de passe invalide" :
                                language == "es" ? "Contraseña inválida" :
                                language == "de" ? "Ungültiges Passwort" :
                                language == "it" ? "Password non valida" :
                                language == "ru" ? "Неверный пароль" :
                                "Invalid password";
        }

        // If there are any errors after verifying the user and password, return a 400 response with the errors
        if (errors.usernameError || errors.passwordError) {
            // Return early if there are validation errors after checking the user and password
            return NextResponse.json({ success: false, error: errors }, { status: 400 });
        }

        // Set the user session for the authenticated user
        await setUserSession(result.userId);

        // Return a success response after setting the user session
        return NextResponse.json({ success: true }, { status: 200 });   
    } catch (error) {
        // Return a 500 response if an unexpected error occurs during login
        return NextResponse.json({ success: false, message: "Login failed", error }, { status: 500 });
    }
}