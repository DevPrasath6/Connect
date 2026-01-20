import React, { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogHeader, DialogDescription } from './ui/dialog'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Link } from 'react-router-dom'
import { MoreHorizontal } from 'lucide-react'
import { Button } from './ui/button'
import { useDispatch, useSelector } from 'react-redux'
import Comment from './Comment'
import apiClient from '@/utils/api'
import { toast } from 'sonner'
import { setPosts } from '@/redux/postSlice'

const CommentDialog = ({ open, setOpen }) => {
  const [text, setText] = useState("");
  const { selectedPost, posts } = useSelector(store => store.post);
  const [comment, setComment] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    if (selectedPost) {
      setComment(selectedPost.comments);
    }
  }, [selectedPost]);

  const changeEventHandler = (e) => {
    const inputText = e.target.value;
    if (inputText.trim()) {
      setText(inputText);
    } else {
      setText("");
    }
  }

  const sendMessageHandler = async () => {

    try {
      const res = await apiClient.post(`/api/v1/post/${selectedPost?._id}/comment`, { text });

      if (res.data.success) {
        const updatedCommentData = [...comment, res.data.comment];
        setComment(updatedCommentData);

        const updatedPostData = posts.map(p =>
          p._id === selectedPost._id ? { ...p, comments: updatedCommentData } : p
        );
        dispatch(setPosts(updatedPostData));
        toast.success(res.data.message);
        setText("");
      }
    } catch (error) {
      console.log(error);
    }
  }

  const handleCommentDelete = (commentId) => {
    const updatedComments = comment.filter(c => c._id !== commentId);
    setComment(updatedComments);

    const updatedPostData = posts.map(p =>
      p._id === selectedPost._id ? { ...p, comments: updatedComments } : p
    );
    dispatch(setPosts(updatedPostData));
  }

  return (
    <Dialog open={open}>
      <DialogContent onInteractOutside={() => setOpen(false)} className="max-w-4xl p-0 flex flex-col h-[80vh]">
        <DialogTitle className="sr-only">Post details and comments</DialogTitle>
        <DialogDescription className="sr-only">View and interact with comments on this post</DialogDescription>
        <div className='flex flex-1 overflow-hidden'>
          {/* Image Section */}
          <div className='w-1/2 bg-gray-950 flex items-center justify-center'>
            <img
              src={selectedPost?.image}
              alt="post_img"
              className='w-full h-full object-contain'
            />
          </div>

          {/* Comments Section */}
          <div className='w-1/2 flex flex-col bg-white dark:bg-gray-950'>
            {/* Header */}
            <div className='flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-800'>
              <div className='flex gap-3 items-center'>
                <img
                  src={selectedPost?.author?.profilePicture || 'https://avatar.iran.liara.run/public'}
                  alt={selectedPost?.author?.username}
                  className='w-10 h-10 rounded-full object-cover border border-gray-300 dark:border-gray-700'
                />
                <div>
                  <Link to={`/profile/${selectedPost?.author?._id}`} className='font-semibold text-sm text-gray-900 dark:text-white hover:text-gray-700 dark:hover:text-gray-300'>
                    {selectedPost?.author?.username}
                  </Link>
                </div>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <button className='p-1 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg transition-colors'>
                    <MoreHorizontal size={20} className='text-gray-600 dark:text-gray-400' />
                  </button>
                </DialogTrigger>
                <DialogContent className="flex flex-col items-center text-sm text-center">
                  <div className='cursor-pointer w-full text-red-600 dark:text-red-500 font-semibold py-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded transition-colors'>
                    Unfollow
                  </div>
                  <div className='cursor-pointer w-full text-gray-900 dark:text-white py-2 hover:bg-gray-100 dark:hover:bg-gray-900 rounded transition-colors'>
                    Add to favorites
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Comments List */}
            <div className='flex-1 overflow-y-auto px-4 py-3 space-y-1'>
              {comment.length > 0 ? (
                comment.map((comment) => (
                  <Comment
                    key={comment._id}
                    comment={comment}
                    onCommentDelete={handleCommentDelete}
                    postId={selectedPost?._id}
                  />
                ))
              ) : (
                <div className='text-center py-8 text-gray-500 dark:text-gray-400'>
                  <p className='text-sm'>No comments yet. Be the first!</p>
                </div>
              )}
            </div>

            {/* Comment Input */}
            <div className='border-t border-gray-200 dark:border-gray-800 px-4 py-3'>
              <div className='flex items-center gap-2'>
                <input
                  type="text"
                  value={text}
                  onChange={changeEventHandler}
                  placeholder='Add a comment...'
                  className='input-field text-sm flex-1'
                />
                <button
                  disabled={!text.trim()}
                  onClick={sendMessageHandler}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    text.trim()
                      ? 'btn-primary'
                      : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default CommentDialog
