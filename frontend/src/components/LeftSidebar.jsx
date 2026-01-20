import { Heart, Home, LogOut, MessageCircle, PlusSquare, Search, TrendingUp, Menu, X } from 'lucide-react'
import React, { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { toast } from 'sonner'
import apiClient from '@/utils/api'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { setAuthUser } from '@/redux/authSlice'
import CreatePost from './CreatePost'
import { setPosts, setSelectedPost } from '@/redux/postSlice'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'
import { Button } from './ui/button'

const LeftSidebar = () => {
    const navigate = useNavigate();
    const { user } = useSelector(store => store.auth);
    const { likeNotification } = useSelector(store => store.realTimeNotification);
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const logoutHandler = async () => {
        try {
            const res = await apiClient.get('/api/v1/user/logout');
            if (res.data.success) {
                dispatch(setAuthUser(null));
                localStorage.removeItem('auth');
                dispatch(setSelectedPost(null));
                dispatch(setPosts([]));
                navigate("/login");
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error.response.data.message);
        }
    }

    const sidebarHandler = (textType) => {
        if (textType === 'Logout') {
            logoutHandler();
        } else if (textType === "Create") {
            setOpen(true);
        } else if (textType === "Profile") {
            navigate(`/profile/${user?._id}`);
        } else if (textType === "Home") {
            navigate("/");
        } else if (textType === 'Messages') {
            navigate("/chat");
        } else if (textType === 'Search') {
            navigate("/search");
        } else if (textType === 'Explore') {
            navigate("/explore");
        } else if (textType === 'Notifications') {
            navigate("/notifications");
        }
        setSidebarOpen(false);
    }

    const sidebarItems = [
        { icon: <Home size={24} />, text: "Home" },
        { icon: <Search size={24} />, text: "Search" },
        { icon: <TrendingUp size={24} />, text: "Explore" },
        { icon: <MessageCircle size={24} />, text: "Messages" },
        { icon: <Heart size={24} />, text: "Notifications" },
        { icon: <PlusSquare size={24} />, text: "Create" },
        {
            icon: (
                <Avatar className='w-6 h-6'>
                    <AvatarImage src={user?.profilePicture} alt="profile" />
                    <AvatarFallback>{user?.username?.[0]?.toUpperCase()}</AvatarFallback>
                </Avatar>
            ),
            text: "Profile"
        },
        { icon: <LogOut size={24} />, text: "Logout" },
    ]

    return (
        <>
            {/* Desktop Sidebar - Instagram Style */}
            <div className='hidden md:fixed md:top-0 md:left-0 md:border-r md:border-gray-200 md:w-64 md:h-screen md:flex md:flex-col md:bg-white md:z-10'>
                <div className='flex flex-col h-full'>
                    {/* Logo */}
                    <div className='p-6'>
                        <div className='text-2xl font-bold text-gray-900'>Connect</div>
                    </div>

                    {/* Navigation Items */}
                    <div className='flex-1 flex flex-col gap-1 px-3 overflow-y-auto'>
                        {sidebarItems.map((item, index) => (
                            <div
                                key={index}
                                onClick={() => sidebarHandler(item.text)}
                                className='flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors duration-200 text-gray-900 relative group'
                            >
                                <div className='w-6 h-6 flex items-center justify-center flex-shrink-0'>
                                    {item.icon}
                                </div>
                                <span className='text-base font-medium hidden lg:inline'>{item.text}</span>
                                {item.text === "Notifications" && likeNotification.length > 0 && (
                                    <span className='ml-auto bg-red-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full'>
                                        {likeNotification.length}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Create Button */}
                    <div className='p-4 border-t border-gray-200'>
                        <button
                            onClick={() => setOpen(true)}
                            className='w-full bg-gray-900 hover:bg-gray-800 text-white py-2 rounded-lg font-semibold transition-colors'
                        >
                            Create
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Navigation - Instagram Style */}
            <div className='md:hidden fixed bottom-0 left-0 right-0 border-t border-gray-200 bg-white z-50'>
                <div className='flex justify-around items-center h-12'>
                    {sidebarItems.slice(0, 6).map((item, index) => (
                        <button
                            key={index}
                            onClick={() => sidebarHandler(item.text)}
                            className='p-3 text-gray-600 hover:text-gray-900 transition-colors relative'
                        >
                            {item.icon}
                            {item.text === "Notifications" && likeNotification.length > 0 && (
                                <span className='absolute top-0 right-1 w-2 h-2 bg-red-600 rounded-full'></span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            <CreatePost open={open} setOpen={setOpen} />
        </>
    )
}

export default LeftSidebar
