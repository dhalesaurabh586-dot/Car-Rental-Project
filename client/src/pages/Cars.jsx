import React, { useEffect, useState } from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import CarCard from '../components/CarCard'
import { useSearchParams } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const Cars = () => {
  // ✅ URL params
  const [searchParams] = useSearchParams()
  const pickupLocation = searchParams.get('pickupLocation')
  const pickupDate = searchParams.get('pickupDate')
  const returnDate = searchParams.get('returnDate')

  const { cars, axios } = useAppContext()

  const [input, setInput] = useState('')
  const [filteredCars, setFilteredCars] = useState([])
  const [loading, setLoading] = useState(false)

  const isSearchData = pickupLocation && pickupDate && returnDate

  // ✅ Filter function
  const applyFilter = () => {
    if (!cars || cars.length === 0) return

    if (input.trim() === '') {
      setFilteredCars(cars)
      return
    }

    const filtered = cars.filter((car) =>
      car.brand?.toLowerCase().includes(input.toLowerCase()) ||
      car.model?.toLowerCase().includes(input.toLowerCase()) ||
      car.category?.toLowerCase().includes(input.toLowerCase()) ||
      car.transmission?.toLowerCase().includes(input.toLowerCase())
    )

    setFilteredCars(filtered)
  }

  // ✅ Availability API
  const searchCarAvailability = async () => {
    try {
      setLoading(true)
      const { data } = await axios.post('/api/bookings/check-availability', {
        location: pickupLocation,
        pickupDate,
        returnDate
      })

      if (data.success) {
        setFilteredCars(data.availableCars || [])

        if (data.availableCars?.length === 0) {
          toast('No cars available')
        }
      } else {
        toast.error(data.message || 'Failed to fetch availability')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  // ✅ Run only when search params change
  useEffect(() => {
    if (isSearchData) {
      searchCarAvailability()
    }
  }, [pickupLocation, pickupDate, returnDate, axios])

  // ✅ Normal filter
  useEffect(() => {
    if (!isSearchData) {
      applyFilter()
    }
  }, [input, cars, isSearchData])

  // ✅ Default load (important fix)
  useEffect(() => {
    if (cars && cars.length > 0 && !isSearchData) {
      setFilteredCars(cars)
    }
  }, [cars, isSearchData])

  return (
    <div>
      {/* Header */}
      <div className='flex flex-col items-center py-20 bg-light max-md:px-4'>
        <Title
          title='Available Cars'
          subTitle='Browse our selection of premium vehicles available for your next adventure.'
        />

        {/* Search */}
        <div className='flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow'>
          <img src={assets.search_icon} alt="" className='w-4.5 h-4.5 mr-2' />

          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder='Search by make, model, category'
            className='w-full h-full outline-none text-gray-500'
          />

          <img src={assets.filter_icon} alt="" className='w-4.5 h-4.5 ml-2' />
        </div>
      </div>

      {/* Cars */}
      <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
        <p className='text-gray-500 xl:px-20 max-w-7xl mx-auto'>
          {loading
            ? 'Searching cars...'
            : `Showing ${filteredCars.length} Cars`}
        </p>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
          {loading ? (
            <p className="text-center col-span-full text-gray-400">
              Loading cars...
            </p>
          ) : filteredCars.length > 0 ? (
            filteredCars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))
          ) : (
            <p className="text-center col-span-full text-gray-400">
              No cars found
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Cars
