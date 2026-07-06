import React, { useEffect } from 'react'
import NavbarOwner from '../../components/owner/NavbarOwner'
import Sidebar from '../../components/owner/Sidebar'
import { Outlet } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {

  const { isOwner, user, navigate } = useAppContext()

  useEffect(() => {
    // Wait until user is loaded
    if (user && !isOwner) {
      navigate('/')
    }
  }, [user, isOwner, navigate])

  return (
    <div className='flex flex-col'>
      <NavbarOwner />

      <div className='flex'>
        <Sidebar />
        <Outlet />
      </div>
    </div>
  )
}

export default Layout