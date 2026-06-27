function SearchBar({ search, setSearch }) {
  return (
    <input
      className="form-control my-4"
      placeholder="Search Blog..."
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
    />
  );
}

export default SearchBar;