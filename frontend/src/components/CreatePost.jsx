import React, { useRef, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { readFileAsDataURL } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import apiClient from '@/utils/api';
import { useDispatch, useSelector } from 'react-redux';
import { setPosts } from '@/redux/postSlice';

const CreatePost = ({ open, setOpen }) => {
  const imageRef = useRef();
  const [file, setFile] = useState("");
  const [caption, setCaption] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);
  const {user} = useSelector(store=>store.auth);
  const {posts} = useSelector(store=>store.post);
  const dispatch = useDispatch();

  const fileChangeHandler = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFile(file);
      const dataUrl = await readFileAsDataURL(file);
      setImagePreview(dataUrl);
    }
  }

  const createPostHandler = async (e) => {
    const formData = new FormData();
    formData.append("caption", caption);
    if (imagePreview) formData.append("image", file);
    try {
      setLoading(true);
      const res = await apiClient.post('/api/v1/post/addpost', formData);
      if (res.data.success) {
        dispatch(setPosts([res.data.post, ...posts]));// [1] -> [1,2] -> total element = 2
        toast.success(res.data.message);
        setOpen(false);
      }
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open}>
      <DialogContent onInteractOutside={() => setOpen(false)} className='max-w-lg'>
        <DialogHeader>
          <DialogTitle>Create new post</DialogTitle>
          <DialogDescription>Share your post with your connections</DialogDescription>
        </DialogHeader>

        {/* User Info */}
        <div className='flex gap-3 items-center border-b border-gray-200 dark:border-gray-800 pb-4'>
          <img
            src={user?.profilePicture || 'https://avatar.iran.liara.run/public'}
            alt={user?.username}
            className='w-10 h-10 rounded-full object-cover border border-gray-300 dark:border-gray-700'
          />
          <div>
            <h1 className='font-semibold text-sm text-gray-900 dark:text-white'>{user?.username}</h1>
            <span className='text-gray-500 dark:text-gray-400 text-xs'>{user?.bio || 'Welcome to Connect'}</span>
          </div>
        </div>

        {/* Caption Input */}
        <textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="What's on your mind?"
          className='textarea-field text-base'
          rows={4}
        />

        {/* Image Preview */}
        {imagePreview && (
          <div className='w-full max-h-64 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800'>
            <img src={imagePreview} alt="preview_img" className='w-full h-full object-cover' />
          </div>
        )}

        {/* Action Buttons */}
        <div className='flex gap-2 pt-2'>
          <input ref={imageRef} type='file' className='hidden' onChange={fileChangeHandler} />
          <button
            onClick={() => imageRef.current.click()}
            className='btn-secondary flex-1 text-sm py-2'
          >
            Add Photo
          </button>
          {imagePreview && (
            loading ? (
              <button disabled className='btn-primary flex-1 text-sm py-2 flex items-center justify-center gap-2 opacity-50 cursor-not-allowed'>
                <Loader2 className='h-4 w-4 animate-spin' />
                Posting...
              </button>
            ) : (
              <button onClick={createPostHandler} className='btn-primary flex-1 text-sm py-2 font-medium'>
                Post
              </button>
            )
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default CreatePost
