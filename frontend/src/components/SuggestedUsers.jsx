import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useScrollReveal } from '@/hooks/useEffects';

const SuggestedUsers = () => {
    const { suggestedUsers } = useSelector(store => store.auth);
    const { ref, isVisible } = useScrollReveal();

    return (
        <div
            ref={ref}
            className={`transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
        >
            <div className='space-y-2 md:space-y-3'>
            {
                suggestedUsers.map((user, index) => {
                    return (
                        <div
                            key={user._id}
                            className='flex items-center justify-between p-3 md:p-4 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-all'
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className='flex items-center gap-3 flex-1 min-w-0'>
                                <Link to={`/profile/${user?._id}`}>
                                    <img
                                        src={user?.profilePicture || 'https://avatar.iran.liara.run/public'}
                                        alt={user?.username}
                                        className='w-10 h-10 rounded-full object-cover border border-gray-300 dark:border-gray-700 flex-shrink-0'
                                    />
                                </Link>
                                <div className='flex-1 min-w-0'>
                                    <h1 className='font-semibold text-sm text-gray-900 dark:text-white'>
                                        <Link to={`/profile/${user?._id}`} className='hover:text-gray-700 dark:hover:text-gray-300 transition-colors'>
                                            {user?.username}
                                        </Link>
                                    </h1>
                                    <p className='text-gray-500 dark:text-gray-400 text-xs truncate'>
                                        {user?.bio || ''}
                                    </p>
                                </div>
                            </div>
                            <button className='text-sm px-4 py-1.5 font-medium rounded-lg transition-colors ml-2 flex-shrink-0 btn-primary'>
                                Follow
                            </button>
                        </div>
                    )
                })
            }
            </div>
        </div>
    )
}

export default SuggestedUsers
