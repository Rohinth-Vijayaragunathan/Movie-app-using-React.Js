import { useState, useEffect, useContext, createContext, children } from "react";

const MovieContext = createContext()

export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([])

    useEffect(() => {
        const storedFavs = localStorage.getItem("favorites")

        if(storedFavs) setFavorites(JSON.parse(storedFavs))
    }, [])

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])
    
    const addToFavorites = (movie) => {
        setFavorites(pre => [...pre, movie])
    }

    const removeFavorites = (movieID) => {
        setFavorites(pre => pre.filter(movie => movie.id !== movieID))
    }

    const isFavorite = (movieID) => {
        return favorites.some(movie => movie.id === movieID)
    }

    const value = {
        favorites,
        addToFavorites,
        removeFavorites,
        isFavorite
    }

    return(
        <MovieContext.Provider value={value}>
        {children}
        </MovieContext.Provider>
    )
}