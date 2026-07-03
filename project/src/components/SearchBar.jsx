import { Search } from "lucide-react";

const SearchBar = ({
  search = "",
  setSearch = () => {},
  category = "All",
  setCategory = () => {},
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col md:flex-row items-center gap-4 border border-transparent dark:border-gray-700"
      >

        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
            size={20}
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full border border-gray-300 dark:border-gray-600 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-900 text-gray-950 dark:text-white"
          />
        </div>

        {/* Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full md:w-60 border border-gray-300 dark:border-gray-600 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 bg-white dark:bg-gray-900 text-gray-950 dark:text-white"
        >
          <option value="All" className="dark:bg-gray-900 text-gray-950 dark:text-white">All Categories</option>
          <option value="Shoes" className="dark:bg-gray-900 text-gray-950 dark:text-white">Shoes</option>
          <option value="Electronics" className="dark:bg-gray-900 text-gray-950 dark:text-white">Electronics</option>
          <option value="Bags" className="dark:bg-gray-900 text-gray-950 dark:text-white">Bags</option>
          <option value="Accessories" className="dark:bg-gray-900 text-gray-950 dark:text-white">Accessories</option>
        </select>

        {/* Search Button */}
        <button
          type="submit"
          className="w-full md:w-auto bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 text-white font-semibold px-8 py-3 rounded-xl transition duration-300 cursor-pointer"
        >
          Search
        </button>
      </form>
    </section>
  );
};

export default SearchBar;
