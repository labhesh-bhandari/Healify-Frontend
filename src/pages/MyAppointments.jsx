import { useContext, useState, useEffect } from 'react'
import {AppContext} from '../context/AppContext'
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'

const MyAppointments = () => {
  const navigate = useNavigate();
  const {backendUrl, token, getDoctorsData} = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "July", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split('-');
    return dateArray[0] + "th " + months[Number(dateArray[1])-1] + " " +  dateArray[2];
  }

  const getUserAppointments = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/user/appointments`, {headers:{token}});
      if(response.data.success){
        setAppointments(response.data.appointments.reverse());
      }
      else{
        toast.error(response.data.message);
      }
    }catch(error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  const cancelAppointment = async(appointmentId) => {
    try {
      const response = await axios.post(`${backendUrl}/api/user/cancel-appointment`, {appointmentId}, {headers: {token}});
      if(response.data.success){
        toast.success(response.data.message);
        getUserAppointments();
        getDoctorsData();
      }
      else{
        toast.error(response.data.message);
      }
    }catch(error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Appointment Payment',
      description: 'Appointment Payment',
      order_id: order.id,
      receipt: order.receipt,
      handler: async(rzpResponse) => {
        try {
          const response = await axios.post(`${backendUrl}/api/user/verify-razorpay`, rzpResponse, {headers: {token}});
          if(response.data.success){
            getUserAppointments();
            navigate('/my-appointments');
          }
          else{
            toast.error(response.data.message);
          }
        }catch(error){
          console.log(error);
          toast.error(error.message);
        }
      }
    }

    const rzp = new window.Razorpay(options);
    rzp.open();
  }

  const appointmentRazorpay = async (appointmentId) =>  {
    try {
      const response = await axios.post(`${backendUrl}/api/user/payment-razorpay`, {appointmentId}, {headers: {token}});
      if(response.data.success){
        initPay(response.data.order);
      }
      else{
        toast.error(response.data.message);
      }
    }catch(error){
      console.log(error);
      toast.error(error.message);
    }
  }

  useEffect(() => {
    if(token){
      getUserAppointments();
    }
  }, [token]);

  return (
    <div>
      <p className='pb-3 mt-13 fomnt-medium text-zinc-700 border-b'>My Appointments</p>
      <div>
        {appointments.map((item, index) => (
          <div className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b' key={index}>
            <div>
              <img className='w-32 bg-indigo-50' src={item.docData.image} alt="" />
            </div>
            <div className='flex-1 text-sm text-zinc-600'>
              <p className='text-neutral-800 font-semibold'>{item.docData.name}</p>
              <p>{item.docData.speciality}</p>
              <p className='text-zinc-700 font-medium mt-1'>Address:</p>
              <p className='text-xs'>{item.docData.address.line1}</p>
              <p className='text-xs'>{item.docData.address.line2}</p>
              <p className='text-neutral-700 text-sm mt-1 font-medium'>Date & Time: <span>{slotDateFormat(item.slotDate)} | {item.slotTime}</span></p>
            </div>
            <div></div>
            <div className='flex flex-col gap-2 justify-end'>
              { !item.cancelled && item.payment && !item.isCompleted && <button className='sm:min-w-48 py-2 border rounded text-white bg-primary'>Paid</button>}
              { !item.cancelled && !item.payment && !item.isCompleted && <button onClick={() => {appointmentRazorpay(item._id)}} className='text-sm text-center text-stone-500 sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300 cursor-pointer'>Pay Online</button>}
              { !item.cancelled && !item.isCompleted && <button onClick={() => {cancelAppointment(item._id)}} className='text-sm text-center text-stone-500 sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300 cursor-pointer'>Cancel Appointment</button>}
              { item.cancelled && !item.isCompleted && <button className='sm:min-w-48 py-2 border border-red-500 rounded text-red-500'>Appointment Cancelled</button>}
              { item.isCompleted && <button className='sm:min-w-48 py-2 border border-green-500 rounded text-green-500'>Appointment Completed</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyAppointments