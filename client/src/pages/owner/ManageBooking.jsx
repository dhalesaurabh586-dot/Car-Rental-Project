import React, { useEffect, useState } from 'react'
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const ManageBooking = () => {

  const {currency, axios} = useAppContext()

  const [bookings, setBookings] = useState([]);

  const fetchOwnerBookings = async () => {
   try {
     const {data} = await axios.get('/api/bookings/owner')
     data.success ? setBookings(data.bookings) : toast.error(data.message)
   } catch (error) {
    toast.error(error.message)
   }
  }

    const changeBookingStatus = async (bookingId, status) => {
   try {
     const {data} = await axios.post('/api/bookings/change-status', {bookingId, status})
     if(data.success){
      toast.success(data.message)
      fetchOwnerBookings()
     }else{
      toast.error(data.message)
     }
   } catch (error) {
    toast.error(error.message)
   }
  }


  useEffect(() => {
    fetchOwnerBookings()
  }, []);

  // ✅ Update booking status
  const updateStatus = (id, newStatus) => {
    setBookings(prev =>
      prev.map(b =>
        b._id === id ? { ...b, status: newStatus } : b
      )
    );
  };

  return (
    <div className="px-4 pt-10 md:px-10 w-full">

      <Title
        title="Manage Your Bookings"
        subTitle="Track all customer bookings, approve or cancel requests, and manage booking details."
      />

      <div className="max-w-4xl w-full rounded-md overflow-hidden border border-borderColor mt-6">

        <table className="w-full border-collapse text-left text-sm text-gray-600">

          <thead className="text-gray-500 bg-gray-50">
            <tr>
              <th className="p-3 font-medium">Car</th>
              <th className="p-3 font-medium max-md:hidden">Date Range</th>
              <th className="p-3 font-medium">Total</th>
              <th className="p-3 font-medium max-md:hidden">Payment</th>
              <th className="p-3 font-medium text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (

              <tr key={booking._id} className="border-t border-borderColor text-gray-500">

                {/* Car */}
                <td className='p-3 flex items-center gap-3'>
                  <img
                    src={booking.car?.image}
                    alt=""
                    className='h-12 w-12 rounded-md object-cover'
                  />
                  <p className='font-medium max-md:hidden'>
                    {booking.car?.brand} {booking.car?.model}
                  </p>
                </td>

                {/* Date */}
                <td className='p-3 max-md:hidden'>
                  {booking.pickupDate?.split('T')[0]} → {booking.returnDate?.split('T')[0]}
                </td>

                {/* Price */}
                <td className='p-3'>
                  {currency}{booking.price}
                </td>

                {/* Payment */}
                <td className='p-3 max-md:hidden'>
                  <span className='bg-gray-100 px-3 py-1 rounded-full text-xs'>
                    Offline
                  </span>
                </td>

                {/* Status / Action */}
                <td className='p-3 text-center'>

                  {booking.status === 'pending' ? (
                    <select onChange={e=> changeBookingStatus(booking._id, e.target.value)}
                      value={booking.status}
                      onChange={(e) => updateStatus(booking._id, e.target.value)}
                      className='px-2 py-1.5 text-gray-500 border border-borderColor rounded-md outline-none'
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirm</option>
                      <option value="cancelled">Cancel</option>
                    </select>
                  ) : (
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold 
                      ${booking.status === 'confirmed'
                        ? 'bg-green-100 text-green-600'
                        : 'bg-red-100 text-red-600'}`}>
                      {booking.status}
                    </span>
                  )}

                </td>

              </tr>

            ))}
          </tbody>

        </table>

      </div>

    </div>
  )
}

export default ManageBooking