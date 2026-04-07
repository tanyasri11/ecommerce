
import React, { useState } from 'react'
import '../CSS/LoginSignup.css'
import { useNavigate } from 'react-router-dom'

const LoginSignup = () => {

  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false); 

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {

    if (!formData.email || !formData.password) return;
    if (!isLogin && !formData.name) return;

    const user = {
      name: formData.name,
      email: formData.email,
      isLoggedIn: true
    };

    localStorage.setItem("user", JSON.stringify(user));

    setIsSubmitted(true); 

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">

        
        {isSubmitted ? (
          <div className="success-screen">
            <h1>{isLogin ? "Login Successful ✅" : "Signup Successful ✅"}</h1>
          </div>
        ) : (
          <>
            <h1>{isLogin ? "Login" : "Sign Up"}</h1>

            <div className='loginsignup-fields'>

              {!isLogin && (
                <input
                  type="text"
                  name="name"
                  placeholder='Your Name'
                  value={formData.name}
                  onChange={handleChange}
                />
              )}

              <input
                type="email"
                name="email"
                placeholder='Your Email-id'
                value={formData.email}
                onChange={handleChange}
              />

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder='Password'
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

            </div>

            <button onClick={handleSubmit}>
              {isLogin ? "Login" : "Continue"}
            </button>

            <p className="loginsignup-login">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <span onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? " Signup here" : " Login here"}
              </span>
            </p>

            
          </>
        )}

      </div>
    </div>
  )
}

export default LoginSignup





