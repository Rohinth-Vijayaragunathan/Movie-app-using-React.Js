import React from "react";
import '../css/Favorite.css'
import MovieCard from "../component/MovieCard";
import { useMovieContext } from "../Contexts/MovieContext";

function Favorite(){
    const { favorites } = useMovieContext()

    if(favorites.length > 0){
        return(
            <div className="favorites">
                <h2>Favorites</h2>
                <div className='movies-grid'>
                        {favorites.map((movie) =>
                            ( 
                            <MovieCard movie={movie} key={movie.id}/>
                        )) }
                </div>
            </div>
        )
    }

    return(
        <div className="favorite-empty">
            <h2>No favorite movies yet</h2>
            <p>start adding your favorite movies and they will appear here</p>
        </div>
    );
}
export default Favorite;