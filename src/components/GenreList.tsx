import useGenres from "../hooks/useGenres";


const GenreList = () => {
    const {genres} = useGenres();

    return (
        <div>
            <h2>Genres</h2>
            <ul>
                {genres.map(genre => (
                    <li key={genre.id}>{genre.name}</li>
                ))}
            </ul>
        </div>
    )
}

 
export default GenreList;