import { useState, useContext, useRef, useEffect } from "react";
import { AuthContext } from "../AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { setIsAuth } = useContext(AuthContext);
    const navigate = useNavigate("");
    const emailRef = useRef("");

    useEffect(() => {
        emailRef.current.focus();
    }, []);

    const handleLogin = () => {
        if (email === "admin@gmail.com" && password === "admin123") {
            alert("Login success");
            setIsAuth(true);
            navigate("/admin");
        }
        else {
            alert("Wrong email or password");
        }
    };

    return (
        <div>
            <h2>Login</h2>
            <input ref={emailRef} placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
            <br />
            <button onClick={handleLogin}>Login</button>
        </div>
    );
}