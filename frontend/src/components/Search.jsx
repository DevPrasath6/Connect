import { useState, useEffect, useCallback } from 'react'
import { Search as SearchIcon, X, Loader2 } from 'lucide-react'
import apiClient from '@/utils/api'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { setAuthUser } from '@/redux/authSlice'

const Search = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector(store => store.auth);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = useCallback(async () => {
        try {
            setLoading(true);
            const res = await apiClient.get(`/api/v1/user/search?q=${searchQuery}`);
            if (res.data.success) {
                setSearchResults(res.data.users);
                setSearched(true);
            }
        } catch (error) {
            console.log(error);
            toast.error('Error searching users');
        } finally {
            setLoading(false);
        }
    }, [searchQuery]);

    // Debounce search
    useEffect(() => {
        if (searchQuery.trim() === '') {
            setSearchResults([]);
            setSearched(false);
            return;
        }

        const timer = setTimeout(() => {
            handleSearch();
        }, 500);

        return () => clearTimeout(timer);
    }, [searchQuery, handleSearch]);

    const handleFollowUnfollow = async (userId) => {
        try {
            const res = await apiClient.post(`/api/v1/user/followorunfollow/${userId}`);
            if (res.data.success) {
                // Update the current user's following list in Redux and localStorage
                const updatedUser = { ...user };
                if (user.following.includes(userId)) {
                    updatedUser.following = user.following.filter(id => id !== userId);
                } else {
                    updatedUser.following.push(userId);
                }
                dispatch(setAuthUser(updatedUser));
                localStorage.setItem('auth', JSON.stringify({ user: updatedUser }));

                // Update search results
                setSearchResults(prev => prev.map(u => {
                    if (u._id === userId) {
                        return { ...u };
                    }
                    return u;
                }));
                toast.success(res.data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Error');
        }
    };

    const handleUserClick = (userId) => {
        navigate(`/profile/${userId}`);
    };

    const clearSearch = () => {
        setSearchQuery('');
        setSearchResults([]);
        setSearched(false);
    };

    return (
        <div className='min-h-screen bg-white dark:bg-[#0a0a0a]'>
            <div className='max-w-2xl mx-auto py-8 md:py-12 px-4 md:px-0'>
                {/* Search Header */}
                <div className='mb-8 md:mb-10'>
                    <h1 className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2'>
                        Search Users
                    </h1>
                    <p className='text-sm text-gray-600 dark:text-gray-400'>
                        Find and connect with people
                    </p>

                    {/* Search Input */}
                    <div className='relative mt-6'>
                        <div className='absolute left-4 top-1/2 transform -translate-y-1/2'>
                            <SearchIcon className='text-gray-400 dark:text-gray-500' size={20} />
                        </div>
                        <input
                            type='text'
                            placeholder='Search by username or email...'
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className='w-full pl-12 pr-12 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-gray-400 dark:focus:border-gray-600 transition-colors duration-200'
                        />
                        {searchQuery && (
                            <button
                                onClick={clearSearch}
                                className='absolute right-4 top-1/2 transform -translate-y-1/2 hover:text-gray-600 dark:hover:text-gray-400'
                            >
                                <X size={20} />
                            </button>
                        )}
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className='flex items-center justify-center py-12'>
                        <Loader2 className='animate-spin text-blue-600 dark:text-blue-400' size={32} />
                    </div>
                )}

                {/* No Search Yet */}
                {!searched && !loading && (
                    <div className='text-center py-16'>
                        <SearchIcon className='mx-auto text-gray-400 dark:text-gray-500 mb-4' size={48} />
                        <p className='text-gray-500 dark:text-gray-400 text-lg'>
                            Start typing to search for users
                        </p>
                    </div>
                )}

                {/* Results */}
                {searched && !loading && (
                    <>
                        {searchResults.length > 0 ? (
                            <div className='space-y-3'>
                                <p className='text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium mb-4'>
                                    {searchResults.length} user{searchResults.length !== 1 ? 's' : ''} found
                                </p>
                                {searchResults.map((u) => (
                                    <div
                                        key={u._id}
                                        className='flex items-center justify-between p-4 md:p-5 rounded-lg border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-all'
                                    >
                                        <div
                                            onClick={() => handleUserClick(u._id)}
                                            className='flex items-center gap-3 flex-1 cursor-pointer'
                                        >
                                            <img
                                                src={u.profilePicture || 'https://avatar.iran.liara.run/public'}
                                                alt={u.username}
                                                className='w-12 h-12 rounded-full object-cover border border-gray-300 dark:border-gray-700'
                                            />
                                            <div className='flex-1 min-w-0'>
                                                <p className='font-semibold text-gray-900 dark:text-white text-sm md:text-base'>
                                                    {u.username}
                                                </p>
                                                <p className='text-xs md:text-sm text-gray-500 dark:text-gray-400 truncate'>
                                                    {u.email}
                                                </p>
                                                {u.followers?.length > 0 && (
                                                  <p className='text-xs text-gray-500 dark:text-gray-500 mt-1'>
                                                    {u.followers.length} followers
                                                  </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* Follow/Unfollow Button */}
                                        <div className='ml-3 flex-shrink-0'>
                                          {user?._id !== u._id && (
                                              <button
                                                  onClick={() => handleFollowUnfollow(u._id)}
                                                  className={`text-sm px-4 py-2 font-medium rounded-lg transition-colors ${
                                                      user?.following?.includes(u._id)
                                                          ? 'btn-secondary'
                                                          : 'btn-primary'
                                                  }`}
                                              >
                                                  {user?.following?.includes(u._id) ? 'Unfollow' : 'Follow'}
                                              </button>
                                          )}
                                          {user?._id === u._id && (
                                              <span className='text-xs font-semibold text-gray-500 dark:text-gray-400'>
                                                  Your account
                                              </span>
                                          )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className='text-center py-16'>
                                <SearchIcon className='mx-auto text-gray-400 dark:text-gray-500 mb-4' size={40} />
                                <p className='text-gray-500 dark:text-gray-400 text-base'>
                                    No users found for <span className='font-semibold'>&quot;{searchQuery}&quot;</span>
                                </p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}

export default Search
