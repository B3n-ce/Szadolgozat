import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";


export default function Login() {
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    const { id, value } = event.target;
    setLoginData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Username:", loginData.username);
    console.log("Password:", loginData.password);

    document.getElementById("hidden-username").value = loginData.username;
    document.getElementById("hidden-password").value = loginData.password;

    setTimeout(() => {
      document.getElementById("thymeleaf-login-form").submit();
    }, 100);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="container">
      <h2>LOG IN</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">E-mail:</label>
        <input name="email" type="email" id="username" value={loginData.username} onChange={handleChange} placeholder="E-mail" required />

        <label htmlFor="password">Password:</label>
        <div style={{ position: "relative" }}>
          <input name="password" type={showPassword ? "text" : "password"} id="password" value={loginData.password} onChange={handleChange} placeholder="Password" required />
          <button className="password-btn" type="button" onClick={togglePasswordVisibility}>{showPassword ? <FaEyeSlash /> : <FaEye />}</button>
        </div>
        <div className="buttons">
          <button className="login" type="submit">LOG IN</button>
        </div>
      </form>
    </div>
  );
}