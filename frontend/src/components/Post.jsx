import React, { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from './ui/dialog'
import { Bookmark, MessageCircle, MoreHorizontal, Heart, Share2, Repeat2 } from 'lucide-react'
import { Button } from './ui/button'
import { FaHeart, FaRegHeart } from "react-icons/fa";
import CommentDialog from './CommentDialog'
import { useDispatch, useSelector } from 'react-redux'
import apiClient from '@/utils/api'
import { toast } from 'sonner'
import { setPosts, setSelectedPost } from '@/redux/postSlice'
import { Badge } from './ui/badge'
import { useScrollReveal } from '@/hooks/useEffects'

const Post = ({ post }) => {
    const [text, setText] = useState("");
    const [open, setOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const { user } = useSelector(store => store.auth);
    const { posts } = useSelector(store => store.post);
    const [liked, setLiked] = useState(post.likes.includes(user?._id) || false);
    const [postLike, setPostLike] = useState(post.likes.length);
    const [comment, setComment] = useState(post.comments);
    const dispatch = useDispatch();
    const { ref, isVisible } = useScrollReveal();

    const changeEventHandler = (e) => {
        const inputText = e.target.value;
        if (inputText.trim()) {
            setText(inputText);
        } else {
            setText("");
        }
    }

    const likeOrDislikeHandler = async () => {
        try {
            const action = liked ? 'dislike' : 'like';
            const res = await apiClient.get(`/api/v1/post/${post._id}/${action}`);
            if (res.data.success) {
                const updatedLikes = liked ? postLike - 1 : postLike + 1;
                setPostLike(updatedLikes);
                setLiked(!liked);

                const updatedPostData = posts.map(p =>
                    p._id === post._id ? {
                        ...p,
                        likes: liked ? p.likes.filter(id => id !== user._id) : [...p.likes, user._id]
                    } : p
                );
                dispatch(setPosts(updatedPostData));
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
        }
    }

    const commentHandler = async () => {
        try {
            const res = await apiClient.post(`/api/v1/post/${post._id}/comment`, { text });
            if (res.data.success) {
                const updatedCommentData = [...comment, res.data.comment];
                setComment(updatedCommentData);

                const updatedPostData = posts.map(p =>
                    p._id === post._id ? { ...p, comments: updatedCommentData } : p
                );

                dispatch(setPosts(updatedPostData));
                toast.success(res.data.message);
                setText("");
            }
        } catch (error) {
            console.log(error);
        }
    }

    const deletePostHandler = async () => {
        try {
            const res = await apiClient.delete(`/api/v1/post/delete/${post?._id}`)
            if (res.data.success) {
                const updatedPostData = posts.filter((postItem) => postItem?._id !== post?._id);
                dispatch(setPosts(updatedPostData));
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.messsage);
        }
    }

    const bookmarkHandler = async () => {
        try {
            const res = await apiClient.get(`/api/v1/post/${post?._id}/bookmark`);
            if(res.data.success){
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className='border-b border-gray-200 bg-white'>
            {/* Post Header */}
            <div className='px-4 md:px-4 py-3 flex items-center justify-between'>
                <div className='flex items-center gap-3 flex-1 min-w-0'>
                    <img
                        src={post.author?.profilePicture || 'https://avatar.iran.liara.run/public'}
                        alt={post.author?.username}
                        className='w-8 h-8 rounded-full object-cover'
                    />
                    <div className='flex-1 min-w-0'>
                        <p className='font-semibold text-sm text-gray-900'>{post.author?.username}</p>
                        {post.author?.bio && <p className='text-xs text-gray-500'>{post.author.bio}</p>}
                    </div>
                </div>

                <Dialog>
                    <DialogTrigger asChild>
                        <button className='text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-100'>
                            <MoreHorizontal size={20} />
                        </button>
                    </DialogTrigger>
                    <DialogContent className="flex flex-col items-center text-sm text-center max-w-xs">
                        <DialogTitle className="sr-only">Post options</DialogTitle>
                        <DialogDescription className="sr-only">Options for managing this post</DialogDescription>
                        {post?.author?._id !== user?._id && <Button variant='ghost' className="cursor-pointer w-full text-red-600 font-medium hover:text-red-700 hover:bg-red-50">Unfollow</Button>}
                        <Button variant='ghost' className="cursor-pointer w-full hover:bg-gray-100">Add to favorites</Button>
                        {user && user?._id === post?.author._id && <Button onClick={deletePostHandler} variant='ghost' className="cursor-pointer w-full text-red-600 hover:bg-red-50">Delete</Button>}
                    </DialogContent>
                </Dialog>
            </div>

            {/* Post Image */}
            {post.image && (
                <div className='w-full bg-gray-200 aspect-square'>
                    <img
                        className='w-full h-full object-cover cursor-pointer'
                        src={post.image}
                        alt={post.caption}
                    />
                </div>
            )}

            {/* Action Buttons */}
            <div className='px-4 md:px-4 py-3 flex items-center justify-between text-gray-600'>
                <div className='flex items-center gap-4'>
                    <button
                        onClick={likeOrDislikeHandler}
                        className='hover:text-gray-900 transition-colors duration-200 group'
                    >
                        {liked ? (
                            <Heart size={24} className='fill-red-600 text-red-600' />
                        ) : (
                            <Heart size={24} />
                        )}
                    </button>

                    <button
                        onClick={() => {
                            dispatch(setSelectedPost(post));
                            setOpen(true);
                        }}
                        className='hover:text-gray-900 transition-colors duration-200'
                    >
                        <MessageCircle size={24} />
                    </button>

                    <button className='hover:text-gray-900 transition-colors duration-200'>
                        <Share2 size={24} />
                    </button>
                </div>

                <button
                    onClick={bookmarkHandler}
                    className='hover:text-gray-900 transition-colors duration-200'
                >
                    <Bookmark size={24} />
                </button>
            </div>

            {/* Likes Count */}
            <div className='px-4 md:px-4 pb-1'>
                <p className='font-semibold text-sm text-gray-900'>
                    {postLike > 0 && `${postLike} ${postLike === 1 ? 'like' : 'likes'}`}
                </p>
            </div>

            {/* Caption */}
            <div className='px-4 md:px-4 pb-3'>
                <p className='text-sm text-gray-900 leading-relaxed'>
                    <span className='font-semibold'>{post.author?.username}</span> {post.caption}
                </p>
            </div>

            {/* Comments Preview */}
            {comment.length > 0 && (
                <div className='px-4 md:px-4 pb-3'>
                    <button
                        onClick={() => {
                            dispatch(setSelectedPost(post));
                            setOpen(true);
                        }}
                        className='text-sm text-gray-500 hover:text-gray-700 transition-colors'
                    >
                        View all {comment.length} comment{comment.length !== 1 ? 's' : ''}
                    </button>
                </div>
            )}

            {/* Comment Input */}
            <div className='px-4 md:px-4 py-3 border-t border-gray-200 flex items-center gap-3'>
                <img
                    src={user?.profilePicture || 'https://avatar.iran.liara.run/public'}
                    alt={user?.username}
                    className='w-6 h-6 rounded-full object-cover'
                />
                <div className='flex-1 flex items-center gap-2'>
                    <input
                        type="text"
                        placeholder='Add a comment...'
                        value={text}
                        onChange={changeEventHandler}
                        className='outline-none text-sm w-full bg-transparent text-gray-900 placeholder-gray-500'
                    />
                    {text && (
                        <button
                            onClick={commentHandler}
                            className='text-blue-500 font-semibold text-sm hover:text-blue-700 transition-colors'
                        >
                            Post
                        </button>
                    )}
                </div>
            </div>

            <CommentDialog open={open} setOpen={setOpen} />
        </div>
    )
}

export default Post
