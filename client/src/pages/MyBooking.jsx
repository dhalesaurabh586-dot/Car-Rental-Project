import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const MyBooking = () => {

  // ✅ FIX
  const { axios, user, currency } = useAppContext()

  const [bookings, setBookings] = useState([])

  // ✅ Fetch bookings
  const fetchMyBookings = async () => {
    try {

      const { data } = await axios.get('/api/bookings/user')

      if (data.success) {
        setBookings(data.bookings)
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }
  }

  // ✅ Fetch when user available
  useEffect(() => {
    if (user) {
      fetchMyBookings()
    }
  }, [user])

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl mx-auto'>

      {/* Title */}
      <Title
        title='My Bookings'
        subTitle='View and manage all your car bookings in one place.'
        align='left'
      />

      {/* Empty State */}
      {bookings.length === 0 && (
        <p className='text-center text-gray-400 mt-10'>
          No bookings found 😔
        </p>
      )}

      {/* Booking List */}
      <div>
        {bookings.map((booking, index) => (

          <div
            key={booking._id}
            className='grid grid-cols-1 md:grid-cols-4 gap-6 p-6
            border border-borderColor rounded-lg mt-5 first:mt-12
            bg-white shadow-sm'
          >

            {/* LEFT */}
            <div className='md:col-span-1'>

              <div className='rounded-md overflow-hidden mb-3'>
                <img
                  src={booking.car?.image}
                  alt=""
                  className='w-full aspect-video object-cover'
                />
              </div>

              <p className='text-lg font-medium mt-2'>
                {booking.car?.brand} {booking.car?.model}
              </p>

              <p className='text-gray-500'>
                {booking.car?.year} • {booking.car?.category} • {booking.car?.location}
              </p>

            </div>

            {/* MIDDLE */}
            <div className='md:col-span-2 space-y-4'>

              {/* Status */}
              <div className='flex items-center gap-2 flex-wrap'>

                <p className='px-3 py-1.5 bg-light rounded'>
                  Booking #{index + 1}
                </p>

                <p
                  className={`px-3 py-1 text-xs rounded-full
                  ${booking.status === 'confirmed'
                      ? 'bg-green-100 text-green-600'
                      : booking.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-600'
                        : 'bg-red-100 text-red-600'
                    }`}
                >
                  {booking.status}
                </p>

              </div>

              {/* Rental Period */}
              <div className='flex items-start gap-2'>

                <img
                  src={assets.calendar_icon_colored}
                  alt=""
                  className='w-4 h-4 mt-1'
                />

                <div>
                  <p className='text-gray-500'>
                    Rental Period
                  </p>

                  <p>
                    {booking.pickupDate?.split('T')[0]}
                    {' '}→{' '}
                    {booking.returnDate?.split('T')[0]}
                  </p>
                </div>

              </div>

              {/* Location */}
              <div className='flex items-start gap-2'>

                <img
                  src={assets.location_icon_colored}
                  alt=""
                  className='w-4 h-4 mt-1'
                />

                <div>
                  <p className='text-gray-500'>
                    Pick-up Location
                  </p>

                  <p>{booking.car?.location}</p>
                </div>

              </div>

            </div>

            {/* RIGHT */}
            <div className='md:col-span-1 flex flex-col justify-between'>

              <div className='text-sm text-gray-500 md:text-right'>

                <p>Total Price</p>

                <h1 className='text-2xl font-semibold text-primary'>
                  {currency}{booking.price}
                </h1>

                <p>
                  Booked on {booking.createdAt?.split('T')[0]}
                </p>

              </div>

            </div>

          </div>

        ))}
      </div>

    </div>
  )
}

export default MyBooking