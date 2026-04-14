import MovieCard from '../component/MovieCard'
import { useState, useEffect } from 'react';
import { getPopularmovies, searchMovies } from '../services/api';
import '../css/Home.css'

function Home(){
    const [searchQuery, setSearchQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try{
                const popularMovies = await getPopularmovies() 
                setMovies(popularMovies)
            } catch(error){
                setError("Failed to load movies...")
                console.log(error)
            } finally{
                setLoading(false)
            }
        }
        loadPopularMovies()
    }, []) 

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(!searchQuery.trim()) return
        if(loading) return

        setLoading(true)
        try{
            const searchResult = await searchMovies(searchQuery)
            setMovies(searchResult)
            setError(null)
        } catch (error){
            setError("failed to search movies...")
            console.log(error)
        } finally{
            setLoading(false)
        }
        setSearchQuery("")
    }

    return(
        <>
            <div className='home'>
                <form onSubmit={handleSubmit} className='search-form'>
                    <input type="text" 
                    placeholder='enter movie...' 
                    className='search-input'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}/>

                    <button className='search-button'>search</button>
                </form>

                {error && <div className='error-message'>{error}</div>}

                {loading ? ( <div className='loading'>loading...</div>) : (
                    <div className='movies-grid'>
                    {movies.map((movie) =>
                         ( 
                          <MovieCard movie={movie} key={movie.id}/>
                    )) }
                    </div>
                )}
            </div>
        </>
    );
}
export default Home;