import { useState, useContext } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Auth() {
    const [mode, setMode] = useState("signup");
    const [authError, setAuthError] = useState("");
    
    const navigate = useNavigate()

    const { signup, user, logout, login } = useContext(AuthContext);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();


    function onSubmit(data) {
        setAuthError(null);
        let result;

        if (mode === "signup") {
           result =  signup(data.email, data.password)
        }
        else {
           result = login(data.email, data.password); 
        }

        if (result.success) {
            navigate("/");
        } else {
        setAuthError(result.error);
        return;

    }

    setAuthError("");
    // alert("Signed Up");
}
    return (
        <div className="page">
            <div className="container">
                <div className="auth-container">
                    { user && <p>User logged in: {user.email}</p>}
                    <button onClick={() => logout()}>
                        logout
                    </button>
                    <h1 className="page-title">
                        {mode === "signup" ? "Sign Up" : "Login"}
                    </h1>

                    <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                        {authError && <div className="error-message">{authError}</div>}
                        <div className="form-group">
                            <label className="form-label" htmlFor="email">Email</label>
                            <input
                                className="form-input"
                                type="email"
                                id="email"
                                {...register("email", { required: "Email is required" })}
                            />
                            {errors.email && (
                                <p className="form-error">{errors.email.message}</p>
                            )}
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="password">Password</label>
                            <input
                                className="form-input"
                                type="password"
                                id="password"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 6,
                                        message: "Password must be at least 6 characters",
                                    },
                                    maxLength: {
                                        value: 12,
                                        message: "Password must be at most 12 characters",
                                    },
                                })}
                            />
                            {errors.password && (
                                <p className="form-error">{errors.password.message}</p>
                            )}
                        </div>
                        {authError && <p className="form-error">{authError}</p>}
                        <button type="submit" className="btn btn-primary btn-large">
                            {mode === "signup" ? "Sign Up" : "Login"}
                        </button>
                    </form>

                    <div className="auth-switch">
                        {mode === "signup" ? (
                            <p>
                                Already have an account?{" "}
                                <span className="auth-link" onClick={() => setMode("login")}>Login</span>
                            </p>
                        ) : (
                            <p>
                                Don't have an account?{" "}
                                <span className="auth-link" onClick={() => setMode("signup")}>Sign Up</span>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}