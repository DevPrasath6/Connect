import { Heart, Trash2 } from 'lucide-react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setLikeNotification } from '@/redux/rtnSlice'

const Notifications = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { likeNotification } = useSelector(store => store.realTimeNotification);

    const handleClearNotification = (notification) => {
        dispatch(setLikeNotification({
            type: 'dislike',
            userId: notification.userId
        }));
    };

    const handleClearAll = () => {
        likeNotification.forEach(notification => {
            dispatch(setLikeNotification({
                type: 'dislike',
                userId: notification.userId
            }));
        });
    };

    const handleNavigateToProfile = (userId) => {
        navigate(`/profile/${userId}`);
    };

    return (
        <div className='min-h-screen bg-white dark:bg-[#0a0a0a]'>
            <div className='max-w-2xl mx-auto py-8 md:py-12 px-4 md:px-0'>
                {/* Header */}
                <div className='mb-8 md:mb-10 flex items-center justify-between'>
                    <div>
                        <h1 className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-1'>
                            Notifications
                        </h1>
                        <p className='text-sm text-gray-600 dark:text-gray-400'>
                            {likeNotification.length === 0
                                ? 'No notifications yet'
                                : `${likeNotification.length} notification${likeNotification.length !== 1 ? 's' : ''}`
                            }
                        </p>
                    </div>
                    {likeNotification.length > 0 && (
                        <button
                            onClick={handleClearAll}
                            className='px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg transition-colors border border-gray-300 dark:border-gray-700'
                        >
                            Clear All
                        </button>
                    )}
                </div>

                {/* Notifications List */}
                {likeNotification.length > 0 ? (
                    <div className='space-y-2 md:space-y-3'>
                        {likeNotification.map((notification, index) => (
                            <div
                                key={index}
                                className='flex items-center justify-between p-4 md:p-5 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-all'
                            >
                                {/* Left: Avatar + Notification Text */}
                                <div
                                    onClick={() => handleNavigateToProfile(notification.userId)}
                                    className='flex items-center gap-3 flex-1 cursor-pointer min-w-0'
                                >
                                    <div className='relative flex-shrink-0'>
                                        <img
                                            src={notification.userImage || 'https://avatar.iran.liara.run/public'}
                                            alt={notification.userName}
                                            className='w-12 h-12 rounded-full object-cover border border-gray-300 dark:border-gray-700'
                                        />
                                        <div className='absolute -bottom-1 -right-1 bg-red-600 rounded-full p-1 shadow-sm'>
                                            <Heart size={10} className='text-white fill-current' />
                                        </div>
                                    </div>

                                    <div className='flex-1 min-w-0'>
                                        <p className='font-semibold text-gray-900 dark:text-white text-sm md:text-base'>
                                            {notification.userName}
                                        </p>
                                        <p className='text-xs md:text-sm text-gray-600 dark:text-gray-400'>
                                            liked your post
                                        </p>
                                    </div>

                                    {notification.postImage && (
                                        <img
                                            src={notification.postImage}
                                            alt='liked post'
                                            className='w-10 h-10 rounded object-cover flex-shrink-0 border border-gray-300 dark:border-gray-700'
                                        />
                                    )}
                                </div>

                                {/* Right: Delete Button */}
                                <button
                                    onClick={() => handleClearNotification(notification)}
                                    className='ml-3 p-2 text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors flex-shrink-0'
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className='text-center py-20'>
                        <div className='flex justify-center mb-4'>
                            <div className='p-3 bg-gray-100 dark:bg-gray-900 rounded-full'>
                                <Heart className='text-gray-400 dark:text-gray-600' size={32} />
                            </div>
                        </div>
                        <p className='text-gray-600 dark:text-gray-400 text-base font-medium'>
                            No notifications yet
                        </p>
                        <p className='text-gray-500 dark:text-gray-500 text-sm mt-2'>
                            When someone likes your post, you&apos;ll see it here
                        </p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Notifications
