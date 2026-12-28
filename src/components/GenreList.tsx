import useData from "../hooks/useData";
import useGenres, { Genre } from "../hooks/useGenres";
import { Button, HStack, Image, List, ListItem, Spinner, Text } from "@chakra-ui/react";
import getCroppedImageUrl from "../services/image-url";

interface Props {
  onSelectGenre: (genre: Genre) => void;
  selectedGenre: Genre | null;
}

const GenreList = ({ onSelectGenre, selectedGenre }: Props) => {
  const { data: genres, isLoading, error } = useData<Genre>("/genres");

  if (isLoading) return <Spinner />;

  if (error) return <Text>Error loading genres</Text>;

  return (
    <div>
      {/* <h2>Genres</h2> */}
      <List>
        {genres.map((genre) => (
          <ListItem key={genre.id} paddingY={2}>
            <HStack paddingY={2}>
              <Image
                boxSize="32px"
                borderRadius={8}
                src={getCroppedImageUrl(genre.image_background)}
                objectFit="cover"
              />
              <Button variant="link" fontSize="lg" onClick={() => onSelectGenre(genre)} fontWeight={selectedGenre?.id === genre.id ? "bold" : "normal"}>
                {genre.name}
              </Button>
            </HStack>
          </ListItem>
        ))}
      </List>
    </div>
  );
};

export default GenreList;
