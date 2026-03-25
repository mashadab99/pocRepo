const SearchGallery = ({ setSearch, search, userDataHandler }) => {
  const searchHandler = (e) => {
    e.preventDefault();
    userDataHandler(search, true, 1);
  };
  return (
    <div className="searchBox d-flex">
      <input
        type="text"
        className="form-control"
        id=""
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && e.shiftKey) {
            setSearch(`${inputValue}\n`);
            e.preventDefault();
          } else if (e.key === "Enter") {
            searchHandler(e);
            e.preventDefault();
          }
        }}
      />
      <img src="images/Search.jpg" alt=""></img>
    </div>
  );
};

export default SearchGallery;
