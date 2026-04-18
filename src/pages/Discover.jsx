import React, { useState, useEffect } from "react";
import { dummyConnectionsData } from "../assets/assets";
import { Search } from "lucide-react";
import UserCard from "../components/UserCard";
import Loading from "../components/Loading";

const Discover = () => {
  const [input, setInput] = useState("");
  const [users, setUsers] = useState(dummyConnectionsData);
  const [loading, setLoading] = useState(false);

  // ---- SEARCH FUNCTION ----
  const handleSearch = (e) => {
    if (e.key === "Enter") {
      setLoading(true);

      const value = input.trim().toLowerCase();

      // Filter based on name, username, location, profession, bio etc.
      const filtered = dummyConnectionsData.filter((user) =>
        `${user.full_name} ${user.username} ${user.location} ${user.bio}`
          .toLowerCase()
          .includes(value)
      );

      setTimeout(() => {
        setUsers(filtered);
        setLoading(false);
      }, 600);
    }
  };

  // ---- RESET USERS WHEN INPUT CLEARS ----
  useEffect(() => {
    if (input.trim() === "") {
      setUsers(dummyConnectionsData);
    }
  }, [input]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-6xl mx-auto p-6">
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Discover People
          </h1>
          <p className="text-slate-600">
            Connect with amazing people and grow your network
          </p>
        </div>

        {/* Search Box */}
        <div className="mb-8 shadow-md rounded-md border border-slate-200/60 bg-white/80">
          <div className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 transform text-slate-400 w-5 h-5" />

              <input
                type="text"
                placeholder="Search people by name, username, profession, or location..."
                className="pl-10 sm:pl-12 py-2 w-full border border-gray-300 rounded-md max-sm:text-sm"
                onChange={(e) => setInput(e.target.value)}
                value={input}
                onKeyUp={handleSearch}
              />
            </div>
          </div>
        </div>

        {/* User Cards */}
        <div className="flex flex-wrap gap-6">
          {!loading &&
            users.map((user) => <UserCard user={user} key={user._id} />)}
        </div>

        {/* Loading Spinner */}
        {loading && <Loading height="60vh" />}
      </div>
    </div>
  );
};

export default Discover;
