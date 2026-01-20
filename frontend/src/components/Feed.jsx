import React, { useRef } from 'react'
import Posts from './Posts'
import { toast } from 'sonner'

const Feed = () => {
  const fileInputRef = useRef(null);

  const handleStoryClick = () => {
    fileInputRef.current?.click();
  };

  const handleStoryUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // TODO: Implement story upload to backend
    toast.success('Story upload feature coming soon!');
  };

  return (
    <div className='flex-1 overflow-y-auto scrollbar-hide bg-white'>
        <div className='max-w-2xl mx-auto'>
            {/* Stories Section */}
            <div className='sticky top-0 z-40 bg-white border-b border-gray-200 px-0 py-4'>
              <div className='flex gap-3 px-4 md:px-6 overflow-x-auto scrollbar-hide pb-2'>
                {/* Add story button - Always visible */}
                <div
                  onClick={handleStoryClick}
                  className='flex flex-col items-center gap-1 cursor-pointer flex-shrink-0 hover:opacity-70 transition-opacity active:scale-95'
                >
                  <div className='w-16 h-16 rounded-full border-2 border-gray-300 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200'>
                    <span className='text-2xl text-gray-800 font-light'>+</span>
                  </div>
                  <p className='text-xs text-gray-800 font-medium max-w-[60px] text-center'>Your Story</p>
                </div>

                {/* Hidden file input for story upload */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleStoryUpload}
                  className="hidden"
                />

                {/* Story cards - Only show uploaded stories when available */}
                {/* TODO: Add real story data from backend */}
              </div>
            </div>

            {/* Posts Feed */}
            <Posts/>
        </div>
    </div>
  )
}

export default Feed
