import { useReducer, useEffect } from "react";
import Card from './Card.jsx';

import { favReducer } from "../hooks/favouriteReducer.jsx";

function initialfav() {
    try {
        return JSON.parse(localStorage.getItem("favourites")) ?? [];
    } catch (err) {
        return [];
    }
}

function Gallery({displayedPhoto, showFav, photos}) {
    
    const [fav, dispatch] = useReducer(favReducer, undefined, initialfav);

    // setting fav in localstorage
    useEffect(() => {
      localStorage.setItem("favourites", JSON.stringify(fav));
    }, [fav]);

    displayedPhoto = showFav ? photos.filter(item => fav.includes(item.id)) : displayedPhoto;

    console.log("fav item: ", fav);

    return (
        <section className='my-3 mx-8 md:mx-10'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
                {
                   displayedPhoto.map((item) => (
                    <Card
                        key={item.id}
                        author={item.author}
                        url={item.download_url}
                        isFav={fav.includes(item.id)}
                        onToggle={() => dispatch({ type: "toggle", payload: item.id })} />
                ))
                }
            </div>
        </section>
    )
}

export default Gallery;
