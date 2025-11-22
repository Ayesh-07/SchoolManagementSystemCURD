import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const Registration = () => {
   
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [errors, setErrors] = useState({}); 

    const navigate = useNavigate();
   
    const handerFunc = (e) => {
        e.preventDefault();

        if (validate()) {
            console.log("Registration Successful! Data:", { name, email });
   
                     localStorage.setItem("adminEmail", email)
                              localStorage.setItem("adminPassword", password)
            
         navigate("/Login")
        } else {
            console.log("Validation Failed. Please check the errors.");
        }
    };

    const validate = () => {
        let newErrors = {};

        if (!name.trim()) {
            newErrors.name = 'Name is required';
        }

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

        if (!confirmPassword.trim()) {
            newErrors.confirmPassword = 'Confirm Password is required.';
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

   
    return (
        <>
            <div className='flex h-screen justify-center items-center bg-slate-500 font-semibold'>
                <form onSubmit={handerFunc}
                    className='px-8 py-8 flex flex-col justify-center rounded shadow-2xl gap-4 w-full max-w-sm bg-white'>

                

                   
                    <label htmlFor="name">Name:</label>
                    <input id="name" 
                        className='drop-shadow-sm p-3 border rounded focus:ring-2 focus:ring-slate-500' 
                        type="text"
                        value={name}
                        placeholder='Enter Your Name'
                        onChange={(e) => { setName(e.target.value) }}
                    />
                    {errors.name && <p style={{ color: 'red', fontSize: '12px', marginTop: '-10px' }}>{errors.name}</p>}

                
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

                   
                    <label htmlFor="confirmPassword">Confirm Password:</label>
                    <input id="confirmPassword" 
                        className='drop-shadow-sm p-3 border rounded focus:ring-2 focus:ring-slate-500' 
                        type="password"
                        value={confirmPassword}
                        placeholder='Confirm Your Password'
                        onChange={(e) => { setConfirmPassword(e.target.value) }}
                    />
                    {errors.confirmPassword && <p style={{ color: 'red', fontSize: '12px', marginTop: '-10px' }}>{errors.confirmPassword}</p>}

                    <button type="submit" className='bg-slate-500 p-3 rounded text-white font-bold mt-4 hover:bg-slate-600 transition duration-200'>
                        Register
                    </button>
                </form>
            </div>
        </>
    )
}

export default Registration;