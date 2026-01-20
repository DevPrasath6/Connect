import { useEffect, useState, useCallback } from 'react'
import { Loader2, Heart, MessageCircle } from 'lucide-react'
import apiClient from '@/utils/api'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setPosts } from '@/redux/postSlice'

const Explore = () => {
    const dispatch = useDispatch();
    const { posts } = useSelector(store => store.post);
    const [loading, setLoading] = useState(false);

    const fetchAllPosts = useCallback(async () => {
        try {
            setLoading(true);
            const res = await apiClient.get('/api/v1/post/all');
            if (res.data.success) {
                dispatch(setPosts(res.data.posts));
            }
        } catch (error) {
            console.log(error);
            toast.error('Failed to load posts');
        } finally {
            setLoading(false);
        }
    }, [dispatch]);

    useEffect(() => {
        fetchAllPosts();
    }, [fetchAllPosts]);

    return (
        <div className='flex-1 overflow-y-auto bg-white'>
            <div className='max-w-7xl mx-auto py-8'>
                {/* Header */}
                <div className='px-4 md:px-8 mb-8'>
                    <h1 className='text-3xl md:text-4xl font-light text-gray-900'>Explore</h1>
                    <p className='text-sm text-gray-500 mt-2'>Discover posts from the community</p>
                </div>

                {/* Loading State */}
                {loading ? (
                    <div className='flex items-center justify-center py-20'>
                        <Loader2 className='animate-spin text-gray-400' size={36} />
                    </div>
                ) : posts && posts.length > 0 ? (
                    <div className='px-2 md:px-4'>
                        <div className='grid grid-cols-3 gap-1 md:gap-3'>
                            {posts.map((post) => (
                                <div
                                    key={post?._id}
                                    className='relative aspect-square bg-gray-100 cursor-pointer overflow-hidden group'
                                >
                                    {post?.image ? (
                                        <>
                                            <img src={post.image} alt='' className='w-full h-full object-cover group-hover:opacity-80 transition-opacity' />
                                            <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white'>
                                                <div className='flex items-center gap-2'>
                                                    <Heart size={20} className='fill-white' />
                                                    <span className='font-semibold'>{post.likes?.length || 0}</span>
                                                </div>
                                                <div className='flex items-center gap-2'>
                                                    <MessageCircle size={20} />
                                                    <span className='font-semibold'>{post.comments?.length || 0}</span>
                                                </div>
                                            </div>
                                        </>
                                    ) : null}
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className='text-center py-20'>
                        <p className='text-gray-500 text-base'>No posts to explore yet</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Explore
