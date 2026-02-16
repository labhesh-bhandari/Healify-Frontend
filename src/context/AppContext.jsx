import { createContext, useEffect, useState } from "react"
import axios from "axios";
import { toast } from "react-toastify";


export const AppContext = createContext();

const AppContextProvider = (props) => {
    const currencySymbol = '₹'

    const [doctors, setDoctors] = useState([]);
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : false);

    const [userData, setUserData] = useState(false);

    const getDoctorsData = async () => {
        try {
            const response = await axios.get(`${backendUrl}/api/doctor/list`);
            if(response.data.success) {
                setDoctors(response.data.doctors);
            }
            else{
                toast.error(response.data.message);
            }
        } catch(error) {
            console.log(error);
            toast.error(error.message);
        }
    }

    useEffect(() => {
        getDoctorsData();
    }, []);


    const loadUserProfile = async () => {
        try {
            const response = await axios.get(`${backendUrl}/api/user/get-profile`, {headers: {token}});
            if(response.data.success) {
                setUserData(response.data.userData);
            }
            else{
                toast.error(response.data.message);
            }
        } catch(error) {
            console.log(error);
            toast.error(error.message);
        }
    }
    useEffect(() => {
        if(token) {
            loadUserProfile();
        }
        else{
            setUserData(false);
        }   
    }, [token]);

    const value = {
        doctors,
        getDoctorsData,
        currencySymbol,
        token, 
        setToken,
        backendUrl,
        userData, 
        setUserData,
        loadUserProfile
    }
    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
}
export default AppContextProvider;