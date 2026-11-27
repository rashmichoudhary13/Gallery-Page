import { FaHeart, FaRegHeart } from "react-icons/fa";

function Card({ author, url, onToggle, isFav }) {

    return (
        <div className="w-full h-full bg-amber-100 p-3 rounded-xl">
            <img src={url} alt="photos" className="w-full h-60 object-cover" />

            <p className="text-2xl mt-2"> {author} </p>

            <div className="flex items-center justify-between mt-4">
                <a
                    className="w-20 h-8 bg-blue-400 text-center p-1 rounded-sm cursor-pointer"
                    href={url}
                    target="_blank"
                    rel="noopener noreferre"
                > View </a>

                <button type="button" onClick={onToggle}>
                    {
                        isFav ? (
                            <FaHeart className="text-xl cursor-pointer text-red-500" />
                        ) : (
                            <FaRegHeart className="text-xl text-gray-500 cursor-pointer" />
                        )
                    }
                </button>
            </div>
        </div>
    )
}

export default Card;