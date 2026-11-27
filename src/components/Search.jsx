import { memo } from "react";
import { LuSearch } from "react-icons/lu";

function Search({ searchInput, onSearch, setFocus}) {
    console.log("child component");
    return (
        <div className="flex relative w-64">
            <input
                type="text"
                className="border-2 w-full py-1 px-3 rounded-sm"
                placeholder="Search by author"
                value={searchInput}
                onChange={(e) => onSearch(e.target.value)}
                onFocus={() => setFocus(true)}
                onBlur={() => setFocus(false)}
            />
            <LuSearch className="absolute right-2 top-1/2 -translate-y-1/2" />
        </div>
    )
}

export default memo(Search);