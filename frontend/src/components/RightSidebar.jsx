import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom';

const RightSidebar = () => {
  const { user } = useSelector(store => store.auth);
  const { suggestedUsers } = useSelector(store => store.auth);

  return (
    <div className='hidden lg:flex w-72 flex-col bg-white'>
      {/* Main Content Area - with Suggested Users */}
      <div className='flex-1 overflow-y-auto p-5'>
        {/* User Card - Instagram Style */}
        <div className='mb-8'>
          <Link to={`/profile/${user?._id}`}>
            <div className='flex items-center justify-between group'>
              <div className='flex items-center gap-4'>
                <img
                  src={user?.profilePicture || 'https://avatar.iran.liara.run/public'}
                  alt={user?.username}
                  className='w-12 h-12 rounded-full object-cover'
                />
                <div>
                  <h2 className='font-semibold text-sm text-gray-900'>{user?.username}</h2>
                  <p className='text-xs text-gray-500'>{user?.bio || 'No bio'}</p>
                </div>
              </div>
              <button className='text-blue-500 font-semibold text-sm hover:text-blue-700 transition-colors'>
                Switch
              </button>
            </div>
          </Link>
        </div>

        {/* Suggested For You Section */}
        <div>
          <div className='flex items-center justify-between mb-4'>
            <h3 className='font-semibold text-sm text-gray-900'>Suggested for you</h3>
            <button className='text-xs text-gray-500 hover:text-gray-700 font-semibold transition-colors'>
              See All
            </button>
          </div>

          {/* Suggested Users List */}
          <div className='space-y-3'>
            {suggestedUsers?.slice(0, 5).map((suggestedUser) => (
              <div key={suggestedUser._id} className='flex items-center justify-between'>
                <Link to={`/profile/${suggestedUser._id}`} className='flex items-center gap-3 flex-1 hover:opacity-70 transition-opacity'>
                  <img
                    src={suggestedUser?.profilePicture || 'https://avatar.iran.liara.run/public'}
                    alt={suggestedUser?.username}
                    className='w-8 h-8 rounded-full object-cover'
                  />
                  <div className='flex-1 min-w-0'>
                    <p className='text-sm font-semibold text-gray-900 truncate'>{suggestedUser?.username}</p>
                    <p className='text-xs text-gray-500'>Suggested for you</p>
                  </div>
                </Link>
                <button className='text-blue-500 font-semibold text-xs hover:text-blue-700 transition-colors'>
                  Follow
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Links */}
        <div className='mt-8 text-xs text-gray-400 space-y-2'>
          <p>About • Help • Press • API • Jobs • Privacy • Terms • Locations • Language • Meta Verified</p>
          <p>© 2024 Connect</p>
        </div>
      </div>
    </div>
  )
}

export default RightSidebar
