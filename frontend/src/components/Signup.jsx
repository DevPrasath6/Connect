import React, { useEffect, useState } from 'react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import apiClient from '@/utils/api';
import { toast } from 'sonner';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useSelector } from 'react-redux';

const Signup = () => {
    const [input, setInput] = useState({
        username: "",
        email: "",
        password: ""
    });
    const [loading, setLoading] = useState(false);
    const {user} = useSelector(store=>store.auth);
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const signupHandler = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const res = await apiClient.post('/api/v1/user/register', input);
            if (res.data.success) {
                navigate("/login");
                toast.success(res.data.message);
                setInput({
                    username: "",
                    email: "",
                    password: ""
                });
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(()=>{
        if(user){
            navigate("/");
        }
    },[])

    return (
        <div className='flex items-center justify-center w-screen h-screen bg-white dark:bg-black'>
            <form onSubmit={signupHandler} className='w-full max-w-md card shadow-xl'>
                <div className='mb-8 text-center'>
                    <div className='text-3xl font-bold text-gradient mb-2'>Connect</div>
                    <p className='text-sm text-gray-600 dark:text-gray-400'>Create your account and start sharing</p>
                </div>

                <div className='space-y-4'>
                    <div>
                        <label className='block text-sm font-semibold text-gray-900 dark:text-white mb-2'>Username</label>
                        <Input
                            type="text"
                            name="username"
                            value={input.username}
                            onChange={changeEventHandler}
                            placeholder="Choose a username"
                            className="input-field"
                        />
                    </div>

                    <div>
                        <label className='block text-sm font-semibold text-gray-900 dark:text-white mb-2'>Email Address</label>
                        <Input
                            type="email"
                            name="email"
                            value={input.email}
                            onChange={changeEventHandler}
                            placeholder="Enter your email"
                            className="input-field"
                        />
                    </div>

                    <div>
                        <label className='block text-sm font-semibold text-gray-900 dark:text-white mb-2'>Password</label>
                        <Input
                            type="password"
                            name="password"
                            value={input.password}
                            onChange={changeEventHandler}
                            placeholder="Create a password"
                            className="input-field"
                        />
                    </div>

                    {loading ? (
                        <Button className='w-full btn-primary py-6'>
                            <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                            Creating account...
                        </Button>
                    ) : (
                        <Button type='submit' className='w-full btn-primary py-6'>
                            Create Account
                        </Button>
                    )}
                </div>

                <div className='mt-6 pt-6 border-t border-gray-200 dark:border-gray-800 text-center'>
                    <p className='text-sm text-gray-600 dark:text-gray-400'>
                        Already have an account?{' '}
                        <Link to="/login" className='text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition-colors'>
                            Sign in
                        </Link>
                    </p>
                </div>
            </form>
        </div>
    )
}

export default Signup
