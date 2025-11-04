import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Register() {
    const [characterData, setCharacterData] = useState({
        name: "",
        email: "",
        password: "",
    })

    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (event) => {
        const { id, value } = event.target;
        setCharacterData((prevData) => ({
            ...prevData,
            [id]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log("Név:", characterData.name);
        console.log("Email:", characterData.email);
        console.log("Jelszó:", characterData.password);

        document.getElementById("hidden-name").value = characterData.name;
        document.getElementById("hidden-email").value = characterData.email;
        document.getElementById("hidden-password").value = characterData.password;

        setTimeout(() => {
            document.getElementById("thymeleaf-form").submit();
        }, 100);
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="container">
            <h1>SIGN UP</h1>

            <form id="thymeleaf-form" action="/registration" method="POST">
                <label htmlFor="name">Username:</label>
                <input type="text" id="name" value={characterData.name} onChange={handleChange} placeholder="Username" required />

                <label htmlFor="email">E-mail:</label>
                <input type="email" id="email" value={characterData.email} onChange={handleChange} placeholder="E-mail" required />

                <label htmlFor="password">Password:</label>
                <div style={{ position: "relative" }}>
                    <input type={showPassword ? "text" : "password"} id="password" value={characterData.password} onChange={handleChange} placeholder="Password" required />
                    <button className="password-btn" type="button" onClick={togglePasswordVisibility}>{showPassword ? <FaEyeSlash /> : <FaEye />}</button>
                </div>
                <input type="hidden" id="hidden-name" name="name" />
                <input type="hidden" id="hidden-email" name="email" />
                <input type="hidden" id="hidden-password" name="password" />
            </form>
            <div className="buttons">
                <button className="register" onClick={handleSubmit}>Sign Up</button>
            </div>
        </div>
    )
}