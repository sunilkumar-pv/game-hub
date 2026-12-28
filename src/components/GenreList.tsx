import useData from "../hooks/useData";
import useGenres, { Genre } from "../hooks/useGenres";


const GenreList = () => {
    const {data: genres} = useData<Genre>('/genres');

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