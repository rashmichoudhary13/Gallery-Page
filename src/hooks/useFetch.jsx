import { useState, useEffect } from "react";

function useFetchPhotos() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [photos, setPhotos] = useState([]);

    useEffect(() => {

        const getPhotos = async () => {
            try {
                const response = await fetch("https://picsum.photos/v2/list");

                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`)
                }

                const data = await response.json();

                setPhotos(data)
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        }

        getPhotos();
    }, []);

    return { loading, error, photos };
}

export default useFetchPhotos;