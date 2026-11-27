import { useState, useMemo, useCallback, useEffect} from "react";
import Gallery from "./components/Gallery";
import Search from './components/Search.jsx';
import PageControl from "./components/PageControl.jsx";
import useFetchPhotos from "./hooks/useFetch.jsx";
import Spinner from './components/Spinner.jsx';

function App() {
  const { loading, photos, error } = useFetchPhotos();
  const [isFocused, setIsFocused] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [showFav, setShowFav] = useState(false);
  const limit = 10;

  const startIndex = (page - 1) * limit;
  const totalPage = Math.ceil(photos.length / 10);

  // Pagination
  let filteredPhotos = photos.slice(startIndex, startIndex + limit);

  // Searching logic
  let searchedPhoto = useMemo(() => {
    return photos.filter(item =>
      item.author.toLowerCase().includes(searchInput.toLowerCase())
    )
  }, [photos, searchInput]);

  const handleSearch = useCallback((value) => {
    setSearchInput(value);
  }, []);

  const displayedPhoto = isFocused && searchInput.trim().length > 0 ? searchedPhoto : filteredPhotos;

  if (loading) {
    return <Spinner />;
  }

  if (error) {
    return <p> Failed to fetch photos...</p>
  }

  return (
    <div className="">
      <div className='grid grid-cols-1 md:grid-cols-2 mx-10'>
        <h2 className='text-3xl md:text-5xl font-bold py-5'> Photo Gallery </h2>

        <div className='flex justify-end items-center gap-5 mb-3 md:mb-0'>
          <Search setFocus={setIsFocused} searchInput={searchInput} onSearch={handleSearch} />
          <button
            className="w-20 h-8 bg-red-200 text-center p-1 rounded-sm cursor-pointer"
            onClick={() => setShowFav(prev => !prev)}> {showFav ? "All" : "Favourites"}
          </button>
        </div>
      </div>

      <div className="">
        <Gallery displayedPhoto={displayedPhoto} showFav={showFav} photos={photos}/>
      </div>

      <PageControl page={page} setPage={setPage} totalPages={totalPage}/>
    </div>
  )
}

export default App
