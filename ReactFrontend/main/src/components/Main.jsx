import React, { useState, useEffect } from "react";

export default function Main() {
    const [loginUrl, setLoginUrl] = useState("#")
    const [registerUrl, setRegisterUrl] = useState("#")

    useEffect(() => {
        const loginElement = document.getElementById("login-link");
        const registrationElement = document.getElementById("registration-link");

        if (loginElement) setLoginUrl(loginElement.href);
        if (registrationElement) setRegisterUrl(registrationElement.href);
    }, []);

    return (
        <div>
            <section className="hero">
                <h2>LET'S GET STARTED!</h2>
                <div className="buttons">
                    <button name="register" className="register-btn" onClick={() => window.location.href = registerUrl}>Register</button>
                    <button name="login" className="login-btn" onClick={() => window.location.href = loginUrl}>Login</button>
                </div>
            </section>
        </div>
    )
}