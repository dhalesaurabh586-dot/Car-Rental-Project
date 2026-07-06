import React, { useState, useEffect } from 'react'
import { assets, ownerMenuLinks } from '../../assets/assets'
import {  NavLink, useLocation } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const Sidebar = () => {

  const {user, axios, fetchUser} = useAppContext()
  const location = useLocation()
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(user?.image)

  // Handle preview safely
  useEffect(() => {
    if (image) {
      const objectUrl = URL.createObjectURL(image)
      setPreview(objectUrl)

      return () => URL.revokeObjectURL(objectUrl)
    }
  }, [image])

 const updateImage = async () => {
  try {
    const formData = new FormData()
    formData.append('image', image)

    const { data } = await axios.post('/api/owner/update-image', formData)

    if (data.success) {
      fetchUser()
      toast.success(data.message)
      setImage(null)
    } else {
      toast.error(data.message)
    }

  } catch (error) {
    toast.error(error.response?.data?.message || error.message)
  }
}

  return (
    <div className='relative min-h-screen md:flex flex-col items-center pt-8 max-w-16 
    md:max-w-60 w-full border-r border-borderColor text-sm'>

      {/* Profile Image */}
      <div className='group relative'>
        <label htmlFor="image">
          <img
            src={preview || "https://images.unsplash.com/photo-1633332755192-727a05c4013"}
            alt=""
            className='h-10 md:h-14 w-10 md:w-14 rounded-full mx-auto object-cover'
          />

          <input
            type="file"
            id="image"
            accept='image/*'
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />

          <div className='absolute hidden inset-0 bg-black/10 rounded-full
          group-hover:flex items-center justify-center cursor-pointer'>
            <img src={assets.edit_icon} alt="" />
          </div>
        </label>
      </div>

      {/* Save Button */}
      {image && (
        <button className='absolute top-2 right-2 flex items-center gap-1 px-2 py-1 
          bg-primary/10 text-primary rounded cursor-pointer' onClick={updateImage}
        >
          Save
          <img src={assets.check_icon} width={13} alt='' />
        </button>
      )}

      {/* User Name */}
      <p className='mt-2 text-base max-md:hidden'>{user?.name}</p>

      {/* Menu */}
      <div className='w-full mt-4'>
        {ownerMenuLinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            className={`relative flex items-center gap-2 w-full 
            py-3 pl-4 first:mt-2 
            ${link.path === location.pathname
                ? 'bg-primary/10 text-primary'
                : 'text-gray-600'}`}
          >
            <img
              src={link.path === location.pathname ? link.coloredIcon : link.icon}
              alt=""
            />

            <span className='max-md:hidden'>{link.name}</span>

            {/* Active Indicator */}
            {link.path === location.pathname && (
              <div className='bg-primary w-1.5 h-8 rounded-l absolute right-0'></div>
            )}
          </NavLink>
        ))}
      </div>

    </div>
  )
}

export default Sidebar