import "./App.css";
import Navbar from "./components/Navbar";
import { useEffect, useState } from "react";
import ReportModal from "./components/ReportModal";
import toast from "react-hot-toast";
import { findSmartMatches } from "./utils/smartMatching";
import { formatTimeAgo } from "./utils/time";

function App() {
  //Data state - base one we store array of items
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("lostFoundItems");
    return saved ? JSON.parse(saved) : [];
  });

  const [matches, setMatches] = useState([]);


  //MOdal component
  const [showModal, setShowModal] = useState(false);

  //Filtering logic state
  const [filter, setFilter] = useState("all");

  //Search Feature logic state
  const [search, setSearch] = useState("");

  //mark as resolved logic state
  const [resolveItemId, setResolveItemId] = useState(null);
  const [enteredKey, setEnteredKey] = useState("");

  // Save to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem("lostFoundItems", JSON.stringify(items));
  }, [items]);

  //handling the listing
  const handleAddItem = (newItem) => {
    setItems((prev) => {
      const updatedItems = [...prev, newItem];

      const smartMatches = findSmartMatches(newItem, updatedItems);
      setMatches(smartMatches);

      return updatedItems;
    });
  };

  //Item badges showing counts of lost and found items
  const lostCount = items.filter((item) => item.type === "lost").length;
  const foundCount = items.filter((item) => item.type === "found").length;
  const totalCount = items.length;

  //Logic that combines both filter and search
  const filteredItems = items.filter((item) => {
    const matchesFilter = filter === "all" || item.type === filter;

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  //Rsolve handling logic - check if the same one posted is making it resolved
  const handleResolveSubmit = () => {
    const item = items.find((i) => i.id === resolveItemId);

    if (!item) return;

    if (item.resolveKey === enteredKey) {
      setItems((prev) =>
        prev.map((i) =>
          i.id === resolveItemId ? { ...i, resolved: true } : i,
        ),
      );

      toast.success("Item marked as resolved 🎉");
    } else {
      toast.error("Invalid resolve key ❌");
      return; // stop here if wrong
    }

    // reset state
    setResolveItemId(null);
    setEnteredKey("");
  };

  return (
    <div className="min-h-screen font-poppins">
      <div className="max-w-6xl mx-auto p-6">
        <Navbar onReportClick={() => setShowModal(true)} />

        {/* Report Modal */}
        <ReportModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onAddItem={handleAddItem}
        />
        {resolveItemId && (
          <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-2xl w-full max-w-sm shadow-xl">
              <h2 className="text-lg font-semibold mb-4">Enter Resolve Key</h2>

              <input
                type="text"
                value={enteredKey}
                onChange={(e) => setEnteredKey(e.target.value)}
                placeholder="Enter your resolve key"
                className="w-full p-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setResolveItemId(null);
                    setEnteredKey("");
                  }}
                  className="px-4 py-2 bg-gray-200 rounded-lg"
                >
                  Cancel
                </button>

                <button
                  onClick={handleResolveSubmit}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-100 shadow-xl rounded-3xl p-8 space-y-10">
          {/* =========== Smart Matching System ============= */}
          {matches.length > 0 && (
            <div
              className="bg-gradient-to-br from-purple-50 to-white 
                    border border-purple-200 rounded-3xl p-6 shadow-sm"
            >
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-purple-700">
                  🔎 Potential Matches Found
                </h3>
                <p className="text-sm text-purple-600 mt-1">
                  Our system automatically analyzed your post and found similar
                  reports.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {matches.map((match) => (
                  <div
                    key={match.id}
                    className="bg-white border border-gray-100 rounded-2xl p-5 
                 shadow-sm hover:shadow-lg hover:-translate-y-1 
                 transition-all duration-300"
                  >
                    {/* IMAGE */}
                    {match.image && (
                      <img
                        src={match.image}
                        alt={match.title}
                        className="w-full h-44 object-cover rounded-xl mb-4"
                      />
                    )}

                    {/* TITLE + MATCH BADGE */}
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-semibold text-lg text-gray-800 leading-snug">
                        {match.title}
                      </h4>

                      <span
                        className="text-xs px-3 py-1 rounded-full 
                     bg-purple-100 text-purple-600 font-semibold shrink-0"
                      >
                        {match.matchScore}% Match
                      </span>
                    </div>

                    {/* LOCATION */}
                    <p className="text-sm text-gray-500 mb-2">
                      📍 {match.location}
                    </p>

                    {/* CONTACT */}
                    <p className="text-sm text-gray-600 font-medium">
                      Contact: {match.contact}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= SEARCH BAR ================= */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search by title, location, or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-3 pr-10 bg-gray-50 border border-gray-200 rounded-2xl 
                 focus:outline-none focus:ring-2 focus:ring-blue-500 
                 focus:bg-white transition-all duration-200"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 
                   text-gray-400 hover:text-gray-600 transition"
              >
                ✕
              </button>
            )}
          </div>

          {/* ================= FILTER BUTTONS ================= */}
          <div className="flex flex-wrap gap-3">
            {[
              { label: "all", count: totalCount },
              { label: "lost", count: lostCount },
              { label: "found", count: foundCount },
            ].map(({ label, count }) => (
              <button
                key={label}
                onClick={() => setFilter(label)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold 
                    transition-all duration-200 flex items-center gap-2
                    ${
                      filter === label
                        ? "bg-blue-600 text-white shadow-md scale-105"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
              >
                {label.toUpperCase()}
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium
            ${
              filter === label
                ? "bg-white text-blue-600"
                : "bg-gray-200 text-gray-700"
            }`}
                >
                  {count}
                </span>
              </button>
            ))}
          </div>

          {/* ================= EMPTY STATE ================= */}
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="bg-gray-100 rounded-full p-6 mb-6 shadow-inner">
                <svg
                  className="w-16 h-16 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5"
                  />
                </svg>
              </div>

              <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                No items found
              </h3>

              <p className="text-gray-500 text-center max-w-md">
                Try adjusting your filters or report a new item.
              </p>
            </div>
          ) : (
            /* ================= ITEMS GRID ================= */
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-100 rounded-2xl p-6 
                     shadow-sm hover:shadow-xl hover:-translate-y-1 
                     transition-all duration-300"
                >
                  {/* CARD HEADER */}
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <h4 className="font-semibold text-lg text-gray-800">
                      {item.title}
                    </h4>

                    <div className="flex gap-2 shrink-0">
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium
                  ${
                    item.type === "lost"
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                  }`}
                      >
                        {item.type.toUpperCase()}
                      </span>

                      {item.resolved && (
                        <span className="text-xs px-2.5 py-1 rounded-full bg-gray-200 text-gray-700 font-medium">
                          RESOLVED
                        </span>
                      )}
                    </div>
                  </div>

                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-44 object-cover rounded-xl mb-4"
                    />
                  )}

                  <p className="text-sm text-gray-500 mb-2">
                    📍 {item.location}
                  </p>

                  <p className="text-gray-700 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <p className="text-xs text-gray-500">
                    Contact: {item.contact}
                  </p>

                  <p className="text-xs text-gray-400 mt-2">
                    {formatTimeAgo(item.date)}
                  </p>

                  {!item.resolved && (
                    <button
                      onClick={() => setResolveItemId(item.id)}
                      className="mt-5 w-full text-sm font-medium
                         bg-blue-600 text-white
                         py-2.5 rounded-xl
                         hover:bg-blue-700
                         transition-all duration-200"
                    >
                      Mark as Resolved
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;