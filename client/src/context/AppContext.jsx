import { useContext, useEffect, useState, createContext } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  const navigate = useNavigate();
  const currency = import.meta.env.VITE_CURRENCY;

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  const [cars, setCars] = useState([]);

  // Error Handler
  const handleError = (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong";

    toast.error(message);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem('token');

    setToken(null);
    setUser(null);
    setIsOwner(false);

    delete axios.defaults.headers.common['Authorization'];

    toast.success('Logged out');

    navigate('/');
  };

  // Fetch User
  const fetchUser = async () => {
    try {

      const { data } = await axios.get('/api/users/data');

      if (data.success) {

        setUser(data.user);
        setIsOwner(data.user.role === 'owner');

      } else {

        logout();

      }

    } catch (error) {

      handleError(error);
      logout();

    }
  };

  // Fetch Cars
  const fetchCars = async () => {
    try {

      const { data } = await axios.get('/api/cars')

      if (data.success) {

        setCars(data.cars);

      } else {

        toast.error(data.message);

      }

    } catch (error) {

      handleError(error);

    }
  };

  // Initial Load
  useEffect(() => {

    const storedToken = localStorage.getItem('token');

    if (storedToken) {

      setToken(storedToken);

      axios.defaults.headers.common[
        'Authorization'
      ] = `Bearer ${storedToken}`;

    }

    fetchCars();

  }, []);

  // Fetch User when token changes
  useEffect(() => {

    if (token) {

      axios.defaults.headers.common[
        'Authorization'
      ] = `Bearer ${token}`;

      fetchUser();

    }

  }, [token]);

  const value = {
    navigate,
    currency,
    axios,

    user,
    setUser,

    token,
    setToken,

    isOwner,
    setIsOwner,

    showLogin,
    setShowLogin,

    pickupDate,
    setPickupDate,

    returnDate,
    setReturnDate,

    cars,
    setCars,

    fetchCars,
    fetchUser,

    logout
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Custom Hook
export const useAppContext = () => {
  return useContext(AppContext);
};