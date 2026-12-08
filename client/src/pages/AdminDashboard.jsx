import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [events, setEvents] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('bookings');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        location: '',
        category: '',
        totalSeats: '',
        ticketPrice: '',
        image: ''
    });

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            navigate('/login');
            return;
        }
        fetchData();
    }, [user, navigate]);

    const fetchData = async () => {
        try {
            const [eventsRes, bookingsRes] = await Promise.all([
                api.get('/events'),
                api.get('/bookings/my')
            ]);
            setEvents(eventsRes.data);
            setBookings(bookingsRes.data);
        } catch (error) {
            console.error('Error fetching admin data', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        try {
            await api.post('/events', formData);
            setFormData({
                title: '',
                description: '',
                date: '',
                location: '',
                category: '',
                totalSeats: '',
                ticketPrice: '',
                image: ''
            });
            await fetchData();
            setActiveTab('events');
        } catch (error) {
            alert(error.response?.data?.message || 'Error creating event');
        }
    };

    const handleDeleteEvent = async (id) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await api.delete(`/events/${id}`);
                fetchData();
            } catch (error) {
                alert('Error deleting event');
            }
        }
    };

    const handleConfirmBooking = async (id, paymentStatus) => {
        try {
            await api.put(`/bookings/${id}/confirm`, { paymentStatus });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Error confirming booking');
        }
    };

    const handleCancelBooking = async (id) => {
        if (window.confirm("Cancel this user's booking request?")) {
            try {
                await api.delete(`/bookings/${id}`);
                fetchData();
            } catch (error) {
                alert(error.response?.data?.message || 'Error cancelling booking');
            }
        }
    };

    if (loading) {
        return (
            <div className="pt-32 pb-20 text-center text-xl font-semibold">
                Loading admin panel...
            </div>
        );
    }

    const totalRevenue = bookings.reduce(
        (sum, b) => (b.paymentStatus === 'paid' && b.status === 'confirmed' ? sum + b.amount : sum),
        0
    );

    const paidClients = new Set(
        bookings
            .filter((b) => b.paymentStatus === 'paid' && b.status === 'confirmed')
            .map((b) => b.userId?._id)
    ).size;

    const pendingCount = bookings.filter((b) => b.status === 'pending').length;

    return (
        <div className="mx-auto max-w-7xl px-4 pt-5 pb-12 md:pt-5">
            {/* Header Banner */}
                <div className='mb-8'>
                    <h1 className="mb-2 text-2xl font-extrabold sm:text-3xl">Admin Dashboard</h1>
                    <p className="text-black-300">Manage events and manually confirm bookings.</p>
                </div>
          

            {/* Admin Stats Row */}
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                    <div>
                        <p className="mb-1 text-sm font-bold uppercase tracking-wider text-gray-500">Total Revenue</p>
                        <h3 className="text-3xl font-black text-green-600">₹{totalRevenue}</h3>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-xl font-bold text-green-500">
                        ₹
                    </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                    <div>
                        <p className="mb-1 text-sm font-bold uppercase tracking-wider text-gray-500">Paid Clients</p>
                        <h3 className="text-3xl font-black text-blue-600">{paidClients}</h3>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-500">
                        👤
                    </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                    <div>
                        <p className="mb-1 text-sm font-bold uppercase tracking-wider text-gray-500">Pending Requests</p>
                        <h3 className="text-3xl font-black text-yellow-600">{pendingCount}</h3>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 text-xl font-bold text-yellow-600">
                        ⏳
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="mb-8 flex flex-wrap gap-3 border-b border-gray-200 pb-4">
                <button
                    type="button"
                    onClick={() => setActiveTab('bookings')}
                    className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                        activeTab === 'bookings'
                            ? 'bg-[#172033] text-white shadow-sm'
                            : 'bg-white text-gray-600 hover:bg-gray-100'
                    }`}
                >
                    Bookings ({bookings.length})
                </button>

                <button
                    type="button"
                    onClick={() => setActiveTab('events')}
                    className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                        activeTab === 'events'
                            ? 'bg-[#172033] text-white shadow-sm'
                            : 'bg-white text-gray-600 hover:bg-gray-100'
                    }`}
                >
                    All Events ({events.length})
                </button>

                <button
                    type="button"
                    onClick={() => setActiveTab('create')}
                    className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold transition ${
                        activeTab === 'create'
                            ? 'bg-[#f07836] text-white shadow-sm'
                            : 'bg-orange-50 text-[#f07836] hover:bg-orange-100'
                    }`}
                >
                    + Create Event
                </button>
            </div>

            {/* TAB 1: CREATE EVENT TAB */}
            {activeTab === 'create' && (
                <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
                    <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
                        <div>
                            <h2 className="text-2xl font-extrabold text-gray-900">Create New Event</h2>
                            <p className="mt-1 text-sm text-gray-500">Fill in the details below to publish a new event.</p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setActiveTab('events')}
                            className="cursor-pointer rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                        >
                            Back to Events
                        </button>
                    </div>

                    <form onSubmit={handleCreateEvent} className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-xs font-bold uppercase text-gray-500">Event Title</label>
                            <input
                                required
                                type="text"
                                placeholder="e.g., Sunburn Music Festival"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#f07836]"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-bold uppercase text-gray-500">Category</label>
                            <input
                                required
                                type="text"
                                placeholder="e.g., Tech, Music, Workshop"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#f07836]"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-bold uppercase text-gray-500">Date</label>
                            <input
                                required
                                type="date"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#f07836]"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-bold uppercase text-gray-500">Location</label>
                            <input
                                required
                                type="text"
                                placeholder="e.g., Delhi, India"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#f07836]"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-bold uppercase text-gray-500">Total Seats</label>
                            <input
                                required
                                type="number"
                                min="1"
                                placeholder="e.g., 100"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#f07836]"
                                value={formData.totalSeats}
                                onChange={(e) => setFormData({ ...formData, totalSeats: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-bold uppercase text-gray-500">Ticket Price (₹)</label>
                            <input
                                required
                                type="number"
                                min="0"
                                placeholder="0 for free"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#f07836]"
                                value={formData.ticketPrice}
                                onChange={(e) => setFormData({ ...formData, ticketPrice: e.target.value })}
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-1.5 block text-xs font-bold uppercase text-gray-500">Image URL</label>
                            <input
                                type="text"
                                placeholder="https://example.com/event-banner.jpg"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#f07836]"
                                value={formData.image}
                                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="mb-1.5 block text-xs font-bold uppercase text-gray-500">Description</label>
                            <textarea
                                required
                                rows="4"
                                placeholder="Write event highlights, schedule, and details..."
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:ring-2 focus:ring-[#f07836]"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>

                        <div className="flex justify-end gap-3 pt-2 md:col-span-2">
                            <button
                                type="button"
                                onClick={() => setActiveTab('events')}
                                className="cursor-pointer rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="cursor-pointer rounded-xl bg-[#f07836] px-8 py-3 font-bold text-white shadow-md transition hover:bg-[#d85f21]"
                            >
                                Publish Event
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* TAB 2: BOOKINGS TAB */}
            {activeTab === 'bookings' && (
                <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
                    <h2 className="mb-6 text-2xl font-bold text-gray-800">Manage Bookings</h2>

                    {bookings.length === 0 ? (
                        <p className="py-10 text-center text-gray-500">No bookings found.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left">
                                <thead>
                                    <tr className="border-b border-gray-200 text-xs uppercase text-gray-500">
                                        <th className="py-3 pr-4">User</th>
                                        <th className="py-3 pr-4">Event</th>
                                        <th className="py-3 pr-4">Seats / Amount</th>
                                        <th className="py-3 pr-4">Status</th>
                                        <th className="py-3 pr-4">Payment</th>
                                        <th className="py-3 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 text-sm">
                                    {bookings.map((booking) => (
                                        <tr key={booking._id} className="hover:bg-gray-50">
                                            <td className="py-4 pr-4 font-semibold text-gray-900">
                                                {booking.userId?.name || 'User'}
                                                <div className="text-xs font-normal text-gray-500">{booking.userId?.email}</div>
                                            </td>
                                            <td className="py-4 pr-4 font-medium text-gray-800">
                                                {booking.eventId?.title || 'Deleted Event'}
                                            </td>
                                            <td className="py-4 pr-4">
                                                {booking.seats} Seats • <span className="font-bold">₹{booking.amount}</span>
                                            </td>
                                            <td className="py-4 pr-4">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                                                        booking.status === 'confirmed'
                                                            ? 'bg-green-100 text-green-700'
                                                            : 'bg-yellow-100 text-yellow-700'
                                                    }`}
                                                >
                                                    {booking.status}
                                                </span>
                                            </td>
                                            <td className="py-4 pr-4">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                                                        booking.paymentStatus === 'paid'
                                                            ? 'bg-blue-100 text-blue-700'
                                                            : 'bg-gray-100 text-gray-600'
                                                    }`}
                                                >
                                                    {booking.paymentStatus}
                                                </span>
                                            </td>
                                            <td className="py-4 text-right">
                                                <div className="flex justify-end gap-2">
                                                    {booking.status === 'pending' && (
                                                        <button
                                                            type="button"
                                                            onClick={() => handleConfirmBooking(booking._id, 'paid')}
                                                            className="cursor-pointer rounded-lg bg-green-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-green-700"
                                                        >
                                                            Confirm & Mark Paid
                                                        </button>
                                                    )}
                                                    <button
                                                        type="button"
                                                        onClick={() => handleCancelBooking(booking._id)}
                                                        className="cursor-pointer rounded-lg bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-100"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}

            {/* TAB 3: ALL EVENTS TAB */}
            {activeTab === 'events' && (
                <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
                    <h2 className="mb-6 text-2xl font-bold text-gray-800">All Published Events</h2>

                    {events.length === 0 ? (
                        <p className="py-10 text-center text-gray-500">No events created yet.</p>
                    ) : (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {events.map((event) => (
                                <div
                                    key={event._id}
                                    className="flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                                >
                                    <div>
                                        <img
                                            src={
                                                event.image ||
                                                'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=800'
                                            }
                                            alt={event.title}
                                            className="h-44 w-full object-cover"
                                        />
                                        <div className="p-5">
                                            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-[#f07836]">
                                                {event.category}
                                            </span>
                                            <h3 className="mt-3 text-lg font-extrabold text-gray-900">{event.title}</h3>
                                            <p className="mt-1 text-xs text-gray-500">
                                                {new Date(event.date).toLocaleDateString()} • {event.location}
                                            </p>
                                            <p className="mt-3 text-sm font-bold text-gray-800">
                                                ₹{event.ticketPrice} • {event.availableSeats ?? event.totalSeats} seats left
                                            </p>
                                        </div>
                                    </div>

                                    <div className="border-t border-gray-100 p-4">
                                        <button
                                            type="button"
                                            onClick={() => handleDeleteEvent(event._id)}
                                            className="w-full cursor-pointer rounded-xl bg-red-50 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-100"
                                        >
                                            Delete Event
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
