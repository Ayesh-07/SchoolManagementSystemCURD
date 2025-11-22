import React, { useState } from 'react';

import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  
    const [errors, setErrors] = useState({});
   
    const [loginError, setLoginError] = useState(""); 

    const navigate = useNavigate();

    const handerFunc = (e) => {
        e.preventDefault();
        
        setErrors({});
        setLoginError("");

        if (validate()) {
            console.log("Validation Passed. Starting Authentication...");
            
            const storedEmail = localStorage.getItem('adminEmail');
            const storedPassword = localStorage.getItem('adminPassword');

          
            if (email === storedEmail && password === storedPassword && storedEmail && storedPassword) {
                
                
                localStorage.setItem('isAuthenticated', 'true');
                console.log("Login Successful! Navigating to Dashboard.");
                
                
                navigate("/Dashboard"); 

            } else {
                
                setLoginError("Invalid Email or Password. Please try again.");
                console.log("Authentication Failed.");
            }
        } else {
            console.log("Validation Failed. Displaying field errors.");
        }
    };


    const validate = () => {
        let newErrors = {};

   
        if (!email.trim()) {
            newErrors.email = 'Email is required.';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email address is invalid.';
        }

        if (!password.trim()) {
            newErrors.password = 'Password is required.';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters long.';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    return (
        <>
            <div className='flex h-screen justify-center items-center bg-slate-500 font-semibold'>
                <form onSubmit={handerFunc}
                    className='px-8 py-8 flex flex-col justify-center rounded shadow-2xl gap-4 w-full max-w-sm bg-white'>

                    <h2 className='text-2xl font-bold text-center text-slate-700 mb-2'>Admin Login</h2>

             
                    <label htmlFor="email">Email:</label>
                    <input id="email" 
                        className='drop-shadow-sm p-3 border rounded focus:ring-2 focus:ring-slate-500' 
                        type="email"
                        value={email}
                        placeholder='Enter Your Email'
                        onChange={(e) => { setEmail(e.target.value) }}
                    />
                  
                    {errors.email && <p style={{ color: 'red', fontSize: '12px', marginTop: '-10px' }}>{errors.email}</p>}


                  
                    <label htmlFor="password">Password:</label>
                    <input id="password" 
                        className='drop-shadow-sm p-3 border rounded focus:ring-2 focus:ring-slate-500' 
                        type="password"
                        value={password}
                        placeholder='Enter Your Password' 
                        onChange={(e) => { setPassword(e.target.value) }}
                    />
                   
                    {errors.password && <p style={{ color: 'red', fontSize: '12px', marginTop: '-10px' }}>{errors.password}</p>}
                    
                  
                    {loginError && <p style={{ color: 'red', fontSize: '14px', textAlign: 'center', marginTop: '10px' }}>{loginError}</p>}


                    <button type="submit" className='bg-slate-500 p-3 rounded text-white font-bold mt-4 hover:bg-slate-600 transition duration-200'>
                        Login
                    </button>


                </form>
            </div>
        </>
    )
}

export default Login;