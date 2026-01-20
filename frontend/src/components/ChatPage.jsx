import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setSelectedUser } from '@/redux/authSlice';
import { MessageCircleCode, Send, Search, ArrowLeft } from 'lucide-react';
import Messages from './Messages';
import apiClient from '@/utils/api';
import { setMessages } from '@/redux/chatSlice';

const ChatPage = () => {
    const [textMessage, setTextMessage] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const { user, suggestedUsers, selectedUser } = useSelector(store => store.auth);
    const { onlineUsers, messages } = useSelector(store => store.chat);
    const dispatch = useDispatch();

    const sendMessageHandler = async (receiverId) => {
        try {
            const res = await apiClient.post(`/api/v1/message/send/${receiverId}`, { textMessage });
            if (res.data.success) {
                dispatch(setMessages([...messages, res.data.newMessage]));
                setTextMessage("");
            }
        } catch (error) {
            console.log(error);
        }
    }

    const filteredUsers = suggestedUsers.filter(user =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        return () => {
            dispatch(setSelectedUser(null));
        }
    },[]);

    return (
        <div className='flex h-screen bg-white md:ml-64'>
            {/* Chat List Sidebar - Narrow like Instagram */}
            <section className='hidden md:flex w-72 border-r border-gray-200 flex-col bg-white'>
                {/* Header */}
                <div className='sticky top-0 bg-white z-10 px-4 py-4 border-b border-gray-200'>
                    <h1 className='font-bold text-xl text-gray-900 mb-4'>Messages</h1>
                    <div className='flex items-center gap-2 bg-gray-100 rounded-full px-3 py-2'>
                        <Search size={16} className='text-gray-500 flex-shrink-0' />
                        <input
                            type="text"
                            placeholder='Search...'
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className='bg-transparent outline-none text-sm w-full text-gray-900 placeholder-gray-500'
                        />
                    </div>
                </div>

                {/* Chat List */}
                <div className='flex-1 overflow-y-auto scrollbar-hide'>
                    {filteredUsers.length === 0 ? (
                        <div className='flex flex-col items-center justify-center h-full text-gray-500 p-4'>
                            <p className='text-sm'>No chats yet</p>
                        </div>
                    ) : (
                        filteredUsers.map((suggestedUser) => {
                            const isOnline = onlineUsers.includes(suggestedUser?._id);
                            return (
                                <div
                                    key={suggestedUser._id}
                                    onClick={() => dispatch(setSelectedUser(suggestedUser))}
                                    className={`flex gap-3 items-center px-3 py-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100 ${
                                        selectedUser?._id === suggestedUser._id ? 'bg-gray-50' : ''
                                    }`}
                                >
                                    <div className='relative flex-shrink-0'>
                                        <img
                                            src={suggestedUser?.profilePicture || 'https://avatar.iran.liara.run/public'}
                                            alt={suggestedUser?.username}
                                            className='w-12 h-12 rounded-full object-cover border border-gray-200'
                                        />
                                        {isOnline && (
                                            <div className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white'></div>
                                        )}
                                    </div>
                                    <div className='flex-1 min-w-0'>
                                        <h3 className='font-semibold text-sm text-gray-900 truncate'>{suggestedUser?.username}</h3>
                                        <p className='text-xs text-gray-500'>{isOnline ? 'Active' : 'Offline'}</p>
                                    </div>
                                </div>
                            )
                        })
                    )}
                </div>
            </section>

            {/* Chat Area - Large like Instagram */}
            {selectedUser ? (
                <section className='flex-1 border-l border-gray-200 flex-col h-full bg-white flex'>
                    {/* Chat Header */}
                    <div className='flex gap-3 items-center px-6 py-4 border-b border-gray-200 sticky top-0 bg-white z-10'>
                        <button
                            onClick={() => dispatch(setSelectedUser(null))}
                            className='md:hidden p-2 hover:bg-gray-100 rounded-lg'
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <img
                            src={selectedUser?.profilePicture || 'https://avatar.iran.liara.run/public'}
                            alt={selectedUser?.username}
                            className='w-10 h-10 rounded-full object-cover border border-gray-200'
                        />
                        <div className='flex-1'>
                            <h2 className='font-semibold text-gray-900'>{selectedUser?.username}</h2>
                            <p className='text-xs text-gray-500'>
                                {onlineUsers.includes(selectedUser?._id) ? 'Active now' : 'Offline'}
                            </p>
                        </div>
                    </div>

                    {/* Messages */}
                    <Messages selectedUser={selectedUser} />

                    {/* Message Input */}
                    <div className='flex items-center gap-3 px-6 py-4 border-t border-gray-200 bg-white'>
                        <input
                            value={textMessage}
                            onChange={(e) => setTextMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && textMessage && sendMessageHandler(selectedUser?._id)}
                            type="text"
                            className='input-field flex-1 text-sm rounded-full px-4'
                            placeholder="Aa"
                        />
                        {textMessage && (
                            <button
                                onClick={() => sendMessageHandler(selectedUser?._id)}
                                className='p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-colors flex-shrink-0'
                            >
                                <Send size={16} />
                            </button>
                        )}
                    </div>
                </section>
            ) : (
                <div className='hidden md:flex flex-1 flex-col items-center justify-center text-gray-500 bg-white'>
                    <MessageCircleCode size={48} className='mb-4 text-gray-300' />
                    <h2 className='text-lg font-semibold text-gray-900'>Your messages</h2>
                    <p className='text-sm text-gray-500 mt-2'>Send and receive messages from your connections</p>
                </div>
            )}

            {/* Mobile View */}
            <div className='md:hidden w-full'>
                {selectedUser ? (
                    <section className='flex flex-col h-full'>
                        <div className='flex gap-3 items-center px-4 py-3 border-b border-gray-200 bg-white sticky top-0 z-10'>
                            <button
                                onClick={() => dispatch(setSelectedUser(null))}
                                className='p-2 hover:bg-gray-100 rounded-lg'
                            >
                                <ArrowLeft size={20} className='text-gray-900' />
                            </button>
                            <img
                                src={selectedUser?.profilePicture || 'https://avatar.iran.liara.run/public'}
                                alt={selectedUser?.username}
                                className='w-10 h-10 rounded-full object-cover border border-gray-200'
                            />
                            <div>
                                <h2 className='font-semibold text-gray-900 text-sm'>{selectedUser?.username}</h2>
                                <p className='text-xs text-gray-500'>
                                    {onlineUsers.includes(selectedUser?._id) ? 'Active' : 'Offline'}
                                </p>
                            </div>
                        </div>
                        <Messages selectedUser={selectedUser} />
                        <div className='flex items-center gap-2 px-4 py-3 border-t border-gray-200 bg-white'>
                            <input
                                value={textMessage}
                                onChange={(e) => setTextMessage(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && textMessage && sendMessageHandler(selectedUser?._id)}
                                type="text"
                                className='input-field flex-1 text-sm rounded-full px-4'
                                placeholder="Aa"
                            />
                            {textMessage && (
                                <button
                                    onClick={() => sendMessageHandler(selectedUser?._id)}
                                    className='p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-colors flex-shrink-0'
                                >
                                    <Send size={16} />
                                </button>
                            )}
                        </div>
                    </section>
                ) : (
                    <div className='flex flex-col h-full bg-white'>
                        {/* Mobile Chat List */}
                        <div className='sticky top-0 bg-white z-10 px-4 py-4 border-b border-gray-200'>
                            <h1 className='font-bold text-xl text-gray-900 mb-3'>Messages</h1>
                            <div className='flex items-center gap-2 bg-gray-100 rounded-full px-3 py-2'>
                                <Search size={16} className='text-gray-500' />
                                <input
                                    type="text"
                                    placeholder='Search...'
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className='bg-transparent outline-none text-sm w-full text-gray-900 placeholder-gray-500'
                                />
                            </div>
                        </div>
                        <div className='flex-1 overflow-y-auto scrollbar-hide'>
                            {filteredUsers.length === 0 ? (
                                <div className='flex flex-col items-center justify-center h-full text-gray-500 p-4'>
                                    <p className='text-sm'>No chats yet</p>
                                </div>
                            ) : (
                                filteredUsers.map((suggestedUser) => {
                                    const isOnline = onlineUsers.includes(suggestedUser?._id);
                                    return (
                                        <div
                                            key={suggestedUser._id}
                                            onClick={() => dispatch(setSelectedUser(suggestedUser))}
                                            className='flex gap-3 items-center px-3 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100'
                                        >
                                            <div className='relative flex-shrink-0'>
                                                <img
                                                    src={suggestedUser?.profilePicture || 'https://avatar.iran.liara.run/public'}
                                                    alt={suggestedUser?.username}
                                                    className='w-12 h-12 rounded-full object-cover border border-gray-200'
                                                />
                                                {isOnline && (
                                                    <div className='absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white'></div>
                                                )}
                                            </div>
                                            <div className='flex-1 min-w-0'>
                                                <h3 className='font-semibold text-sm text-gray-900 truncate'>{suggestedUser?.username}</h3>
                                                <p className='text-xs text-gray-500'>{isOnline ? 'Active' : 'Offline'}</p>
                                            </div>
                                        </div>
                                    )
                                })
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ChatPage
