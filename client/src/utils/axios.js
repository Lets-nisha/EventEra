// client/src/utils/axios.js

const initialEvents = [
  {
    _id: "evt_1",
    title: "React & Node.js Developer Retreat",
    description:
      "Join us for a 3-day deep dive into modern full-stack web development. Perfect for developers looking to take their skills to the next level.",
    date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    location: "Silicon Valley Innovation Center, CA",
    category: "Technology",
    totalSeats: 200,
    availableSeats: 200,
    ticketPrice: 0,
    imageUrl:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800",
  },
  {
    _id: "evt_2",
    title: "Neon Nights EDM Festival",
    description:
      "Experience an unforgettable night of EDM, techno, and dazzling light shows with top DJs from around the globe.",
    date: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
    location: "Grand Arena, New York",
    category: "Music",
    totalSeats: 500,
    availableSeats: 500,
    ticketPrice: 1500,
    imageUrl:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800",
  },
  {
    _id: "evt_3",
    title: "Global Leaders Business Summit",
    description:
      "A premium gathering of CEOs, founders, and investors discussing the future of global commerce and AI integration.",
    date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    location: "The Ritz-Carlton, London",
    category: "Business",
    totalSeats: 150,
    availableSeats: 150,
    ticketPrice: 5000,
    imageUrl:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=800",
  },
  {
    _id: "evt_4",
    title: "Modern Art Expo 2024",
    description:
      "Discover breathtaking contemporary and modern arts from underground and trending artists this season.",
    date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    location: "Downtown Art Museum",
    category: "Art",
    totalSeats: 300,
    availableSeats: 300,
    ticketPrice: 200,
    imageUrl:
      "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&q=80&w=800",
    image:
      "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&q=80&w=800",
  },
  {
    _id: "evt_5",
    title: "Startup Pitch & Pitch Competition",
    description:
      "Watch 25 startups pitch for 1 million dollars in seed funding. Great networking for entrepreneurs and angel investors.",
    date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    location: "Convention Center, Miami",
    category: "Business",
    totalSeats: 250,
    availableSeats: 250,
    ticketPrice: 100,
    imageUrl:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
  },
  {
    _id: "evt_6",
    title: "Cloud Computing Architecture Seminar",
    description:
      "A purely technical breakdown of scalable cloud solutions, multi-region routing, and serverless compute processing.",
    date: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000).toISOString(),
    location: "Tech Hub, Seattle",
    category: "Technology",
    totalSeats: 100,
    availableSeats: 100,
    ticketPrice: 600,
    imageUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
  },
];

const initialUsers = [
  {
    _id: "usr_admin",
    name: "Admin User",
    email: "admin@eventera.com",
    password: "123",
    role: "admin",
    isVerified: true,
  },
  {
    _id: "usr_1",
    name: "Demo User",
    email: "user@eventera.com",
    password: "123",
    role: "user",
    isVerified: true,
  },
];

// 'ev_events_v2' का उपयोग करने से पुराना कैश अपने आप हट जाएगा
const EVENTS_KEY = "ev_events_v2";

const initStorage = () => {
  if (!localStorage.getItem(EVENTS_KEY))
    localStorage.setItem(EVENTS_KEY, JSON.stringify(initialEvents));
  if (!localStorage.getItem("ev_users"))
    localStorage.setItem("ev_users", JSON.stringify(initialUsers));
  if (!localStorage.getItem("ev_bookings"))
    localStorage.setItem("ev_bookings", JSON.stringify([]));
};
initStorage();

const getDB = (key) => JSON.parse(localStorage.getItem(key) || "[]");
const saveDB = (key, data) => localStorage.setItem(key, JSON.stringify(data));
const getCurrentUser = () =>
  JSON.parse(localStorage.getItem("userInfo") || "null");
const delay = (ms = 200) => new Promise((res) => setTimeout(res, ms));

const throwErr = (message, extra = {}) => {
  const err = new Error(message);
  err.response = { data: { message, ...extra } };
  throw err;
};

const api = {
  get: async (url) => {
    await delay();
    const events = getDB(EVENTS_KEY);
    const bookings = getDB("ev_bookings");
    const users = getDB("ev_users");
    const currentUser = getCurrentUser();

    if (url.startsWith("/events")) {
      if (url.includes("?search=")) {
        const query = decodeURIComponent(
          url.split("?search=")[1] || "",
        ).toLowerCase();
        return {
          data: events.filter((e) => e.title.toLowerCase().includes(query)),
        };
      }
      if (url === "/events") return { data: events };

      const id = url.split("/events/")[1];
      const event = events.find((e) => e._id === id);
      if (!event) throwErr("Event not found");
      return { data: event };
    }

    if (url === "/bookings/my") {
      if (!currentUser) throwErr("Unauthorized");
      const populated = bookings.map((b) => ({
        ...b,
        eventId: events.find((e) => e._id === b.eventId) || null,
        userId: users.find((u) => u._id === b.userId) || {
          name: "User",
          email: "",
        },
      }));

      if (currentUser.role === "admin") {
        return { data: populated.reverse() };
      }
      return {
        data: populated
          .filter((b) => b.userId?._id === currentUser._id)
          .reverse(),
      };
    }

    return { data: [] };
  },

  post: async (url, body = {}) => {
    await delay();
    const users = getDB("ev_users");
    const events = getDB(EVENTS_KEY);
    const bookings = getDB("ev_bookings");
    const currentUser = getCurrentUser();

    if (url === "/auth/login") {
      const user = users.find(
        (u) => u.email === body.email && u.password === body.password,
      );
      if (!user) throwErr("Invalid email or password");
      return { data: { ...user, token: "mock-jwt-token" } };
    }

    if (url === "/auth/register") {
      if (users.some((u) => u.email === body.email))
        throwErr("Email already registered");
      const newUser = {
        _id: "usr_" + Date.now(),
        name: body.name,
        email: body.email,
        password: body.password,
        role: "user",
        isVerified: false,
      };
      saveDB("ev_users", [...users, newUser]);
      return {
        data: { message: "OTP sent (Enter any 6 digits)", email: body.email },
      };
    }

    if (url === "/auth/verify-otp") {
      if (!body.otp || body.otp.length < 6)
        throwErr("Please enter a 6-digit OTP");
      const idx = users.findIndex((u) => u.email === body.email);
      if (idx === -1) throwErr("User not found");
      users[idx].isVerified = true;
      saveDB("ev_users", users);
      return { data: { ...users[idx], token: "mock-jwt-token" } };
    }

    if (url === "/bookings/send-otp") {
      return { data: { message: "OTP sent! Enter any 6 digits." } };
    }

    if (url === "/bookings") {
      if (!body.otp || body.otp.length < 6) throwErr("Invalid 6-digit OTP");
      const evIdx = events.findIndex((e) => e._id === body.eventId);
      if (evIdx === -1) throwErr("Event not found");
      if (events[evIdx].availableSeats <= 0) throwErr("Event is sold out");

      events[evIdx].availableSeats -= 1;
      saveDB(EVENTS_KEY, events);

      const newBooking = {
        _id: "bk_" + Date.now(),
        userId: currentUser._id,
        eventId: body.eventId,
        amount: Number(events[evIdx].ticketPrice),
        status: "pending",
        paymentStatus:
          Number(events[evIdx].ticketPrice) === 0 ? "paid" : "not_paid",
        bookedAt: new Date().toISOString(),
      };
      saveDB("ev_bookings", [...bookings, newBooking]);
      return { data: newBooking };
    }

    if (url === "/events") {
      const newEvent = {
        ...body,
        _id: "evt_" + Date.now(),
        totalSeats: Number(body.totalSeats),
        availableSeats: Number(body.totalSeats),
        ticketPrice: Number(body.ticketPrice),
        imageUrl: body.image,
      };
      saveDB(EVENTS_KEY, [newEvent, ...events]);
      return { data: newEvent };
    }

    return { data: {} };
  },

  put: async (url, body = {}) => {
    await delay();
    if (url.includes("/bookings/") && url.endsWith("/confirm")) {
      const id = url.split("/bookings/")[1].split("/confirm")[0];
      const bookings = getDB("ev_bookings");
      const idx = bookings.findIndex((b) => b._id === id);
      if (idx !== -1) {
        bookings[idx].status = "confirmed";
        bookings[idx].paymentStatus = body.paymentStatus;
        saveDB("ev_bookings", bookings);
      }
      return { data: bookings[idx] };
    }
    return { data: {} };
  },

  delete: async (url) => {
    await delay();
    if (url.startsWith("/events/")) {
      const id = url.split("/events/")[1];
      const events = getDB(EVENTS_KEY).filter((e) => e._id !== id);
      saveDB(EVENTS_KEY, events);
      return { data: { message: "Event deleted" } };
    }
    if (url.startsWith("/bookings/")) {
      const id = url.split("/bookings/")[1];
      const bookings = getDB("ev_bookings");
      const events = getDB(EVENTS_KEY);
      const bkIdx = bookings.findIndex((b) => b._id === id);
      if (bkIdx !== -1 && bookings[bkIdx].status !== "cancelled") {
        const evIdx = events.findIndex(
          (e) => e._id === bookings[bkIdx].eventId,
        );
        if (evIdx !== -1) {
          events[evIdx].availableSeats += 1;
          saveDB(EVENTS_KEY, events);
        }
        bookings[bkIdx].status = "cancelled";
        saveDB("ev_bookings", bookings);
      }
      return { data: { message: "Booking cancelled" } };
    }
    return { data: {} };
  },
};
export default api;




// ------------------------------------------------------------------backen fetch data -------------------------------------------------------
// import axios from 'axios';

// const api = axios.create({
//     baseURL: 'http://localhost:5000/api',
//     headers:{
//       'Content-Type': 'application/json'
//     },
// });

// api.interceptors.request.use((config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
// });

// export default api;
