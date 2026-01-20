import React, { useState } from 'react'
import useGetUserProfile from '@/hooks/useGetUserProfile';
import { Link, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Heart, MessageCircle } from 'lucide-react';
import apiClient from '@/utils/api';
import { toast } from 'sonner';
import { setAuthUser } from '@/redux/authSlice';

const Profile = () => {
  const params = useParams();
  const userId = params.id;
  useGetUserProfile(userId);
  const [activeTab, setActiveTab] = useState('posts');
  const dispatch = useDispatch();

  const { userProfile, user } = useSelector(store => store.auth);

  const isLoggedInUserProfile = user?._id === userProfile?._id;
  const isFollowing = user?.following?.includes(userProfile?._id) || false;

  const handleFollowUnfollow = async () => {
    try {
      const res = await apiClient.post(`/api/v1/user/followorunfollow/${userProfile?._id}`);
      if (res.data.success) {
        const updatedUser = {
          ...user,
          following: isFollowing
            ? user.following.filter(id => id !== userProfile?._id)
            : [...(user.following || []), userProfile?._id]
        };
        dispatch(setAuthUser(updatedUser));
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || 'Error updating follow status');
    }
  }

  const displayedPost = activeTab === 'posts' ? userProfile?.posts : userProfile?.bookmarks;

  return (
    <div className='flex-1 bg-white overflow-y-auto'>
      <div className='max-w-4xl mx-auto py-6 md:py-12'>
        {/* Profile Header */}
        <div className='px-4 md:px-6 pb-6 border-b border-gray-200'>
          <div className='flex gap-8 md:gap-12'>
            {/* Avatar */}
            <div className='flex-shrink-0'>
              <img
                src={userProfile?.profilePicture || 'https://avatar.iran.liara.run/public'}
                alt={userProfile?.username}
                className='w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-2 border-gray-300'
              />
            </div>

            {/* Info Section */}
            <div className='flex-1 flex flex-col justify-start gap-4'>
              {/* Username and Actions */}
              <div className='flex items-center gap-4 flex-wrap'>
                <h1 className='text-2xl md:text-4xl font-light text-gray-900'>
                  {userProfile?.username}
                </h1>
                <div className='flex gap-2'>
                  {isLoggedInUserProfile ? (
                    <>
                      <Link to="/account/edit" className='btn-secondary px-6 py-2 font-semibold'>
                        Edit profile
                      </Link>
                      <button className='btn-secondary px-6 py-2 font-semibold'>
                        Share profile
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={handleFollowUnfollow}
                        className={`px-8 py-2 font-semibold rounded-lg transition-colors ${
                          isFollowing
                            ? 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                            : 'bg-blue-500 text-white hover:bg-blue-600'
                        }`}
                      >
                        {isFollowing ? 'Following' : 'Follow'}
                      </button>
                      <button className='btn-secondary px-6 py-2 font-semibold'>
                        Message
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className='flex gap-8'>
                <div>
                  <p className='text-xl font-semibold text-gray-900'>
                    {userProfile?.posts?.length || 0}
                  </p>
                  <p className='text-sm text-gray-500'>posts</p>
                </div>
                <div>
                  <p className='text-xl font-semibold text-gray-900'>
                    {userProfile?.followers?.length || 0}
                  </p>
                  <p className='text-sm text-gray-500'>followers</p>
                </div>
                <div>
                  <p className='text-xl font-semibold text-gray-900'>
                    {userProfile?.following?.length || 0}
                  </p>
                  <p className='text-sm text-gray-500'>following</p>
                </div>
              </div>

              {/* Bio */}
              {userProfile?.bio && (
                <div>
                  <p className='text-sm text-gray-900 font-semibold'>{userProfile.username}</p>
                  <p className='text-sm text-gray-700'>{userProfile.bio}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className='border-b border-gray-200 px-4 md:px-6 flex gap-8 sticky top-0 bg-white z-10'>
          <button
            onClick={() => setActiveTab('posts')}
            className={`py-4 px-2 text-sm font-semibold border-t-2 transition-colors ${
              activeTab === 'posts'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Posts
          </button>
          <button
            onClick={() => setActiveTab('bookmarks')}
            className={`py-4 px-2 text-sm font-semibold border-t-2 transition-colors ${
              activeTab === 'bookmarks'
                ? 'border-gray-900 text-gray-900'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Saved
          </button>
        </div>

        {/* Posts Grid */}
        {displayedPost && displayedPost.length > 0 ? (
          <div className='grid grid-cols-3 gap-1 md:gap-4 px-1 md:px-0'>
            {displayedPost.map((post) => (
              <div key={post._id} className='aspect-square bg-gray-100 cursor-pointer overflow-hidden group'>
                <img
                  src={post.image}
                  alt=''
                  className='w-full h-full object-cover group-hover:opacity-75 transition-opacity'
                />
                <div className='hidden group-hover:flex absolute inset-0 bg-black/50 items-center justify-center gap-4 text-white'>
                  <div className='flex items-center gap-2'>
                    <Heart size={24} className='fill-white' />
                    <span className='font-semibold'>{post.likes?.length || 0}</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <MessageCircle size={24} />
                    <span className='font-semibold'>{post.comments?.length || 0}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className='text-center py-20 text-gray-500'>
            <p className='text-sm'>No {activeTab} yet</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile
