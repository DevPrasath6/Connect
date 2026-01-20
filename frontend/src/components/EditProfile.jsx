import React, { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import apiClient from '@/utils/api';
import { Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { setAuthUser } from '@/redux/authSlice';

const EditProfile = () => {
    const imageRef = useRef();
    const { user } = useSelector(store => store.auth);
    const [loading, setLoading] = useState(false);
    const [input, setInput] = useState({
        profilePhoto: user?.profilePicture,
        bio: user?.bio,
        gender: user?.gender
    });
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const fileChangeHandler = (e) => {
        const file = e.target.files?.[0];
        if (file) setInput({ ...input, profilePhoto: file });
    }

    const selectChangeHandler = (value) => {
        setInput({ ...input, gender: value });
    }


    const editProfileHandler = async () => {
        console.log(input);
        const formData = new FormData();
        formData.append("bio", input.bio);
        formData.append("gender", input.gender);
        if(input.profilePhoto){
            formData.append("profilePhoto", input.profilePhoto);
        }
        try {
            setLoading(true);
            const res = await apiClient.post('/api/v1/user/profile/edit', formData);
            if(res.data.success){
                const updatedUserData = {
                    ...user,
                    bio:res.data.user?.bio,
                    profilePicture:res.data.user?.profilePicture,
                    gender:res.data.user.gender
                };
                dispatch(setAuthUser(updatedUserData));
                navigate(`/profile/${user?._id}`);
                toast.success(res.data.message);
            }

        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || 'Error updating profile');
        } finally{
            setLoading(false);
        }
    }
    return (
        <div className='flex justify-center min-h-screen bg-white dark:bg-[#0a0a0a]'>
            <div className='w-full max-w-2xl py-8 md:py-12 px-4 md:px-8'>
                <section className='flex flex-col gap-8'>
                    {/* Header */}
                    <div>
                        <h1 className='text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2'>Edit Profile</h1>
                        <p className='text-sm text-gray-600 dark:text-gray-400'>Update your profile information</p>
                    </div>

                    {/* Profile Photo Section */}
                    <div className='border border-gray-200 dark:border-gray-800 rounded-lg p-5 md:p-6'>
                        <h2 className='text-lg font-semibold text-gray-900 dark:text-white mb-4'>Profile Photo</h2>
                        <div className='flex items-center gap-4'>
                            <img
                                src={user?.profilePicture || 'https://avatar.iran.liara.run/public'}
                                alt={user?.username}
                                className='w-16 h-16 rounded-full object-cover border border-gray-300 dark:border-gray-700'
                            />
                            <div>
                                <h3 className='font-medium text-gray-900 dark:text-white text-sm mb-2'>
                                    {user?.username}
                                </h3>
                                <input ref={imageRef} onChange={fileChangeHandler} type='file' className='hidden' />
                                <button
                                    onClick={() => imageRef?.current.click()}
                                    className='btn-primary text-sm px-4 py-2'
                                >
                                    Change Photo
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Bio Section */}
                    <div className='border border-gray-200 dark:border-gray-800 rounded-lg p-5 md:p-6'>
                        <label className='block text-lg font-semibold text-gray-900 dark:text-white mb-3'>
                            Bio
                        </label>
                        <textarea
                            value={input.bio}
                            onChange={(e) => setInput({ ...input, bio: e.target.value })}
                            placeholder='Tell us about yourself'
                            className='textarea-field'
                            maxLength={150}
                        />
                        <p className='text-xs text-gray-500 dark:text-gray-400 mt-2'>
                            {input.bio?.length || 0} / 150
                        </p>
                    </div>

                    {/* Gender Section */}
                    <div className='border border-gray-200 dark:border-gray-800 rounded-lg p-5 md:p-6'>
                        <label className='block text-lg font-semibold text-gray-900 dark:text-white mb-3'>
                            Gender
                        </label>
                        <Select defaultValue={input.gender} onValueChange={selectChangeHandler}>
                            <SelectTrigger className="w-full input-field">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectItem value="male">Male</SelectItem>
                                    <SelectItem value="female">Female</SelectItem>
                                    <SelectItem value="other">Other</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Action Buttons */}
                    <div className='flex gap-3'>
                        <button
                            onClick={() => navigate(`/profile/${user?._id}`)}
                            className='btn-secondary flex-1 text-sm py-2'
                        >
                            Cancel
                        </button>
                        <button
                            onClick={editProfileHandler}
                            disabled={loading}
                            className='btn-primary flex-1 text-sm py-2 flex items-center justify-center gap-2'
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={16} className='animate-spin' />
                                    Saving...
                                </>
                            ) : (
                                'Save Changes'
                            )}
                        </button>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default EditProfile
