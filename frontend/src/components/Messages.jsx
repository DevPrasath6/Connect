import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import useGetAllMessage from '@/hooks/useGetAllMessage'
import useGetRTM from '@/hooks/useGetRTM'
import { Trash2 } from 'lucide-react'
import apiClient from '@/utils/api'
import { toast } from 'sonner'
import { setMessages } from '@/redux/chatSlice'

const Messages = ({ selectedUser }) => {
    useGetRTM();
    useGetAllMessage();
    const {messages} = useSelector(store=>store.chat);
    const {user} = useSelector(store=>store.auth);
    const dispatch = useDispatch();

    const handleDeleteMessage = async (messageId) => {
        try {
            const res = await apiClient.delete(`/api/v1/message/${messageId}`);
            if (res.data.success) {
                const updatedMessages = messages.filter(msg => msg._id !== messageId);
                dispatch(setMessages(updatedMessages));
                toast.success('Message deleted');
            }
        } catch (error) {
            console.log(error);
            toast.error('Failed to delete message');
        }
    };

    return (
        <div className='overflow-y-auto flex-1 p-4 md:p-6 flex flex-col'>
            {/* User Header */}
            <div className='flex justify-center mb-6 pb-6 border-b border-gray-200'>
                <div className='flex flex-col items-center justify-center'>
                    <img
                        src={selectedUser?.profilePicture || 'https://avatar.iran.liara.run/public'}
                        alt={selectedUser?.username}
                        className='w-16 h-16 rounded-full object-cover border border-gray-200 mb-3'
                    />
                    <h2 className='font-semibold text-gray-900 text-lg'>{selectedUser?.username}</h2>
                    <Link to={`/profile/${selectedUser?._id}`} className='mt-3 btn-secondary text-sm px-4 py-2'>
                        View Profile
                    </Link>
                </div>
            </div>

            {/* Messages Container */}
            <div className='flex-1 flex flex-col gap-3 mb-4'>
                {messages && messages.length > 0 ? (
                   messages.map((msg) => {
                        return (
                            <div key={msg._id} className={`flex ${msg.senderId === user?._id ? 'justify-end' : 'justify-start'} group`}>
                                <div className='flex items-end gap-2'>
                                    {msg.senderId === user?._id && (
                                        <button
                                            onClick={() => handleDeleteMessage(msg._id)}
                                            className='opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-50 rounded text-red-600'
                                            title='Delete message'
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    )}
                                    <div className={`px-4 py-2 rounded-lg max-w-xs break-words text-sm ${
                                        msg.senderId === user?._id
                                            ? 'bg-blue-500 text-white rounded-br-none'
                                            : 'bg-gray-200 text-gray-900 rounded-bl-none'
                                    }`}>
                                        {msg.message}
                                    </div>
                                </div>
                            </div>
                        )
                    })
                ) : (
                    <div className='flex-1 flex items-center justify-center'>
                        <p className='text-gray-500 text-sm'>
                            No messages yet. Say hello!
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Messages
