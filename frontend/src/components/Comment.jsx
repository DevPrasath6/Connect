import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { useSelector } from 'react-redux'
import { Trash2 } from 'lucide-react'
import apiClient from '@/utils/api'
import { toast } from 'sonner'

const Comment = ({ comment, onCommentDelete, postId }) => {
    const { user } = useSelector(store => store.auth);
    const isCommentAuthor = user?._id === comment?.author?._id;

    const handleDeleteComment = async () => {
        try {
            const res = await apiClient.delete(`/api/v1/post/${postId}/comment/${comment._id}`);
            if(res.data.success) {
                onCommentDelete(comment._id);
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Error deleting comment');
        }
    }

    return (
        <div className='py-3 border-b border-gray-200 dark:border-gray-800 last:border-b-0'>
            <div className='flex gap-3 items-start justify-between group'>
                <div className='flex gap-3 items-start flex-1 min-w-0'>
                    <img
                        src={comment?.author?.profilePicture || 'https://avatar.iran.liara.run/public'}
                        alt={comment?.author?.username}
                        className='w-8 h-8 rounded-full object-cover border border-gray-300 dark:border-gray-700 flex-shrink-0'
                    />
                    <div className='flex-1 min-w-0'>
                        <div className='bg-gray-100 dark:bg-gray-900 rounded-lg px-3 py-2'>
                            <h1 className='font-semibold text-sm text-gray-900 dark:text-white'>
                                {comment?.author?.username}
                            </h1>
                            <p className='text-sm text-gray-700 dark:text-gray-300 break-words'>
                                {comment?.text}
                            </p>
                        </div>
                    </div>
                </div>
                {isCommentAuthor && (
                    <button
                        onClick={handleDeleteComment}
                        className='opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1.5 hover:bg-red-100 dark:hover:bg-red-500/10 rounded-lg flex-shrink-0'
                    >
                        <Trash2 size={16} className='text-red-500 dark:text-red-400' />
                    </button>
                )}
            </div>
        </div>
    )
}

export default Comment
