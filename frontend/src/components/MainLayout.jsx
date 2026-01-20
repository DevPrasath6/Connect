import React from 'react'
import { Outlet } from 'react-router-dom'
import LeftSidebar from './LeftSidebar'

const MainLayout = () => {
  return (
    <div className='flex h-screen bg-white'>
      <LeftSidebar/>
      <div className='flex-1 overflow-hidden md:ml-64 mb-12 md:mb-0'>
        <div className='h-full overflow-y-auto bg-white'>
          <Outlet/>
        </div>
      </div>
    </div>
  )
}

export default MainLayout
