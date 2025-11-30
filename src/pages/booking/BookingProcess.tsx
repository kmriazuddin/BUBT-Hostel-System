/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useGetAllSlotsAvailabilityQuery } from "@/redux/features/admin/slotManagementApi";
import { authApi } from "@/redux/features/auth/authApi";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  setBookingData,
  TBooking,
} from "@/redux/features/booking/bookingSlice";
import SectionTitle from "@/components/ui/SectionTitle";

const BookingProcess: React.FC = () => {
  const { id: roomId } = useParams<{ id: string }>();

  // ⭐ Selected date state
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // ⭐ Selected slots
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);

  const user = useAppSelector((state) => state.auth.user);
  const { data: userData } = authApi.useGetUserByEmailQuery(user?.email);

  // ⭐ ALWAYS format date as YYYY-MM-DD
  const formattedDate = selectedDate.toLocaleDateString("en-CA");

  // ⭐ Fetch slots dynamically based on date & room
  const { data: slotData, isLoading } = useGetAllSlotsAvailabilityQuery({
    date: formattedDate,
    roomId,
  });

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // ⭐ reset selected slots when date changes
  useEffect(() => {
    setSelectedSlots([]);
  }, [selectedDate]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  // ⭐ Safe check for available slots
  const availableSlots = slotData?.data?.filter((slot: any) => !slot.isBooked) || [];

  const handleSlotSelection = (slotId: string) => {
    setSelectedSlots((prev) =>
      prev.includes(slotId)
        ? prev.filter((id) => id !== slotId)
        : [...prev, slotId]
    );
  };

  const handleBookingConfirmation = () => {
    const payload: TBooking = {
      date: formattedDate,
      slots: selectedSlots,
      room: roomId as string,
      user: userData?.data?._id,
    };
    dispatch(setBookingData(payload));
    navigate("/checkout");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <SectionTitle
        subHeading="Booking Process"
        sectionImg="https://i.ibb.co/SdK0n79/section-title-vector.png"
      />

      <div className="bg-white border mt-5 border-cyan-500 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Select Booking Date</h2>

        {/* ⭐ FIX: Proper DatePicker type */}
        <DatePicker
          selected={selectedDate}
          onChange={(date) => date && setSelectedDate(date)}
          dateFormat="yyyy/MM/dd"
          className="border p-2 rounded-lg"
        />

        <h2 className="text-xl font-semibold mt-6 mb-4">
          Available Time Slots
        </h2>

        {/* ⭐ Always update UI based on backend response */}
        {availableSlots.length > 0 ? (
          <ul className="list-disc pl-5">
            {availableSlots.map((slot: any) => (
              <li key={slot._id} className="mb-2">
                <input
                  type="checkbox"
                  id={slot._id}
                  checked={selectedSlots.includes(slot._id)}
                  onChange={() => handleSlotSelection(slot._id)}
                />
                <label htmlFor={slot._id} className="ml-2">
                  {slot.startTime} - {slot.endTime}
                </label>
                <span className="ml-4 text-green-500">(Available)</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No available slots for this date.</p>
        )}

        <h2 className="text-xl font-semibold mt-6 mb-4">Your Information</h2>

        {userData ? (
          <div className="bg-slate-200 p-4 rounded-lg">
            <p>
              <strong>Name:</strong> {userData.data.name}
            </p>
            <p>
              <strong>Email:</strong> {userData.data.email}
            </p>
            <p>
              <strong>Phone:</strong> {userData.data.phone}
            </p>
            <p>
              <strong>Address:</strong> {userData.data.address}
            </p>
          </div>
        ) : (
          <p className="text-gray-500">User information not available.</p>
        )}

        <div className="mt-6 gap-2 flex justify-between">
          <button
            onClick={handleBookingConfirmation}
            disabled={selectedSlots.length === 0}
            className={`bg-cyan-500 text-white px-6 py-3 rounded-lg text-base md:text-lg font-semibold hover:bg-pink-500 transition ${
              selectedSlots.length === 0
                ? "opacity-50 text-gray-500 cursor-not-allowed"
                : ""
            }`}
          >
            Checkout
          </button>

          <Link
            to={`/room/${roomId}`}
            className="bg-green-500 text-white px-6 py-3 rounded-lg text-base md:text-lg font-semibold hover:bg-green-800 transition"
          >
            Back to Room Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookingProcess;
