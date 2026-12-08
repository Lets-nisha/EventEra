import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../utils/axios";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaSearch,
  FaTicketAlt,
  FaShieldAlt,
  FaArrowRight,
  FaRegClock,
  FaUsers,
  FaStar,
} from "react-icons/fa";

const Home = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => fetchEvents(), 400);
    return () => clearTimeout(timeoutId);
  }, [search]);

  const fetchEvents = async () => {
    try {
      const { data } = await api.get(
        `/events?search=${encodeURIComponent(search)}`,
      );
      setEvents(data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#172033]">
      {/* HERO SECTION - SPLIT DESIGN */}

      <section className="flex items-center overflow-x-hidden px-5 pt-28 pb-8 md:px-12 md:pt-24 lg:min-h-screen lg:px-20 lg:pt-24 lg:pb-8">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left Content  */}
          <div className="order-2 lg:order-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-xs font-bold text-orange-700 lg:text-sm">
              <FaStar />
              YOUR NEXT EXPERIENCE STARTS HERE
            </div>

            <h1 className="text-4xl font-black leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
              Life is an <span className="text-[#f07836]">Event.</span>
              <br />
              Make it{" "}
              <span className="font-serif italic font-medium">Memorable.</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-gray-500 md:text-base">
              From live concerts to inspiring conferences, discover experiences
              that bring people together. Find something amazing happening near
              you.
            </p>

            {/* Search */}
            <div className="mt-6 flex max-w-xl items-center rounded-2xl border border-gray-200 bg-white p-1.5 shadow-lg shadow-gray-200/50">
              <FaSearch className="ml-3.5 text-lg text-[#f07836]" />

              <input
                type="text"
                placeholder="Search for an event..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm outline-none md:text-base"
              />

              <button
                type="button"
                className="rounded-xl bg-[#f07836] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#d85f21] md:text-base"
              >
                Search
              </button>
            </div>

            {/* Small stats */}
            <div className="mt-6 flex flex-wrap gap-8 border-t border-gray-200 pt-5">
              <div>
                <h3 className="text-2xl font-black">01</h3>
                <p className="mt-0.5 text-xs text-gray-500 md:text-sm">
                  Discover Events
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-black">02</h3>
                <p className="mt-0.5 text-xs text-gray-500 md:text-sm">
                  Book Your Seat
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-black">03</h3>
                <p className="mt-0.5 text-xs text-gray-500 md:text-sm">
                  Enjoy Moments
                </p>
              </div>
            </div>
          </div>

          {/* Right Image Design  */}
          <div className="relative order-1 mx-auto w-full max-w-lg lg:order-2">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-orange-200/70 blur-3xl" />

            <div className="relative h-[340px] overflow-hidden rounded-[30px] bg-gray-200 shadow-2xl md:h-[420px] lg:h-[440px]">
              <img
                src="https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1200"
                alt="Live Music Event"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 text-white">
                <span className="rounded-full bg-[#f07836] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider">
                  Featured Experience
                </span>

                <h2 className="mt-3 text-2xl font-black md:text-3xl">
                  Feel The Music.
                </h2>

                <p className="mt-1 text-xs text-gray-200 md:text-sm">
                  Discover unforgettable live experiences.
                </p>
              </div>
            </div>

            {/* Floating Card 1 */}
            <div className="absolute left-3 top-5 rounded-2xl bg-white p-3.5 shadow-xl sm:-left-5 sm:top-8 md:-left-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-lg text-[#f07836]">
                  <FaTicketAlt />
                </div>

                <div>
                  <p className="text-[11px] text-gray-400">Your experience</p>
                  <h3 className="text-sm font-black">Starts Here!</h3>
                </div>
              </div>
            </div>

            {/* Floating Card 2 */}
            <div className="absolute -bottom-4 right-3 rounded-2xl bg-[#172033] px-4 py-3.5 text-white shadow-xl sm:right-5">
              <p className="text-[11px] text-gray-400">Make memories</p>
              <h3 className="mt-0.5 text-base font-bold">
                Live More. Enjoy More.
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION - SEPARATE DESIGN */}

      <section className="border-y border-gray-200 bg-white px-5 py-12 md:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-gray-200 md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="flex items-center gap-5 px-5 py-6 md:py-2">
            <FaRegClock className="text-4xl text-[#f07836]" />

            <div>
              <h3 className="font-bold">Quick Booking</h3>
              <p className="mt-1 text-sm text-gray-500">
                Book tickets in a few clicks.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5 px-5 py-6 md:py-2">
            <FaTicketAlt className="text-4xl text-[#f07836]" />

            <div>
              <h3 className="font-bold">Easy Access</h3>
              <p className="mt-1 text-sm text-gray-500">
                Manage your event tickets.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-5 px-5 py-6 md:py-2">
            <FaShieldAlt className="text-4xl text-[#f07836]" />

            <div>
              <h3 className="font-bold">Secure Booking</h3>
              <p className="mt-1 text-sm text-gray-500">
                Safe and reliable experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS - DARK SEPARATE DESIGN */}

      <section className="bg-[#172033] px-5 py-20 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-bold uppercase tracking-[4px] text-[#f07836]">
                Explore What's Happening
              </p>

              <h2 className="mt-4 text-4xl font-black text-white md:text-5xl">
                Upcoming Events<span className="text-[#f07836]">.</span>
              </h2>

              <p className="mt-4 text-gray-400">
                Find your next favourite experience.
              </p>
            </div>

            <div className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white">
              {events.length} Events Available
            </div>
          </div>

          {loading ? (
            <div className="py-20 text-center text-xl text-white">
              Loading Events...
            </div>
          ) : events.length === 0 ? (
            <div className="rounded-3xl bg-white p-16 text-center">
              <FaTicketAlt className="mx-auto text-5xl text-[#f07836]" />
              <h3 className="mt-5 text-2xl font-bold">No Events Found</h3>
              <p className="mt-3 text-gray-500">
                Try searching for another event.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <div
                  key={event._id}
                  className="group overflow-hidden rounded-2xl bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  {/* Image */}

                  <div className="relative h-60 overflow-hidden bg-gray-200">
                    {event.imageUrl ? (
                      <img
                        src={event.imageUrl}
                        alt={event.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-orange-100 text-2xl font-bold text-orange-700">
                        {event.category || "Event"}
                      </div>
                    )}

                    <div className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase text-[#f07836] shadow">
                      {event.category || "Event"}
                    </div>

                    <div className="absolute bottom-4 right-4 rounded-xl bg-[#172033] px-4 py-2 font-bold text-white">
                      {event.ticketPrice === 0
                        ? "FREE"
                        : `₹${event.ticketPrice}`}
                    </div>
                  </div>

                  {/* Details */}

                  <div className="p-6">
                    <h3 className="line-clamp-1 text-xl font-black text-[#172033]">
                      {event.title}
                    </h3>

                    <div className="mt-5 space-y-4 text-sm text-gray-500">
                      <div className="flex items-center gap-3">
                        <FaCalendarAlt className="text-[#f07836]" />

                        {new Date(event.date).toLocaleDateString(undefined, {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </div>

                      <div className="flex items-center gap-3">
                        <FaMapMarkerAlt className="text-[#f07836]" />

                        <span className="line-clamp-1">{event.location}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <FaUsers className="text-[#f07836]" />
                        {event.availableSeats} Seats Available
                      </div>
                    </div>

                    {/* Availability */}

                    <div className="mt-6">
                      <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-[#f07836]"
                          style={{
                            width: `${
                              event.totalSeats > 0
                                ? Math.min(
                                    100,
                                    Math.max(
                                      0,
                                      (event.availableSeats /
                                        event.totalSeats) *
                                        100,
                                    ),
                                  )
                                : 0
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    <Link
                      to={`/events/${event._id}`}
                      className="mt-6 flex items-center justify-between rounded-xl bg-[#172033] px-5 py-4 font-bold text-white transition hover:bg-[#f07836]"
                    >
                      Explore Event
                      <FaArrowRight />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FOOTER - INDEPENDENT DESIGN */}

      <footer className="bg-[#101827] px-5 py-14 text-white md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-8 border-b border-white/10 pb-10 md:flex-row">
            <div>
              <h2 className="text-3xl font-black">
                Event<span className="text-[#f07836]">Era.</span>
              </h2>

              <p className="mt-3 max-w-sm text-sm leading-7 text-gray-400">
                Discover exciting events and create memories that last forever.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-white/5 px-5 py-4">
              <FaTicketAlt className="text-2xl text-[#f07836]" />
              <span className="font-bold">Experience More!</span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-gray-500 md:flex-row">
            <p>© {new Date().getFullYear()} EventEra. All rights reserved.</p>

            <p>Made for unforgettable experiences.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
