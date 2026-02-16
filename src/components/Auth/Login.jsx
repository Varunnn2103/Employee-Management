import React, { useState } from 'react'
import {motion} from 'framer-motion'

const Login = ({handleLogin}) => {    

    const [email, setemail] = useState('')
    const [Password, setPassword] = useState('')

    const submitHandler= (e) =>{
        e.preventDefault()
        handleLogin(email, Password)
        setemail('')
        setPassword('')

    }


  return (
    <div className='flex h-screen w-screen items-center justify-center bg-[#111] relative overflow-hidden'>
        <div className='absolute h-64 w-64 bg-emerald-500/20 blur-[120px] top-10 left-10 rounded-full'></div>
        <div className='absolute h-64 w-64 bg-emerald-500/10 blur-[100px] bottom-10 right-10 rounded-full'></div>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className='z-10 bg-[#1c1c1c]/40 backdrop-blur-xl border rounded-3xl p-12 border-emerald-500/30 shadow-2xl'
        >
            <h1 className='text-center text-4xl font-bold text-white mb-8 tracking-tight'>
                Login <span className='text-emerald-400'>Account</span>
            </h1>
            
            <form 
                onSubmit={(e) => submitHandler(e)}
                className='flex flex-col items-center justify-center'
            >
                <div className="relative group w-full">
                    <input 
                        onChange={(e) => setemail(e.target.value)}
                        required 
                        className='w-full bg-transparent border-2 placeholder:text-gray-500 text-white outline-none border-emerald-500/50 focus:border-emerald-400 rounded-full py-3 px-6 transition-all duration-300' 
                        type="email" 
                        placeholder='Enter your email' 
                    />
                </div>

                <div className="relative group w-full mt-4">
                    <input
                        value={Password}
                        onChange={(e) => setPassword(e.target.value)}
                        required 
                        className='w-full bg-transparent border-2 placeholder:text-gray-500 text-white outline-none border-emerald-500/50 focus:border-emerald-400 rounded-full py-3 px-6 transition-all duration-300' 
                        type="password"
                         
                        placeholder='Enter your password' 
                    />
                </div>

                <button className='w-full hover:shadow-[0_0_20px_rgba(52,211,153,0.4)] text-black font-bold outline-none bg-emerald-400 hover:bg-emerald-300 rounded-full py-3 px-10 mt-8 transition-all active:scale-95'>
                    Log in
                </button>
                
                <p className='text-gray-500 text-sm mt-6 cursor-pointer hover:text-emerald-300 transition-colors'>
                    If you are Admin provide admin Credetials?
                </p>
            </form>
        </motion.div>
    </div>
  );
}

export default Login