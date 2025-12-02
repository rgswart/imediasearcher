// src/tests/components/SearchResults.test.js //

// Imports //

//Import reducer actions
import favouritesReducer, { addFavourite } from "../../store/favouritesSlice";

//Import utility functions for media labels
import {
  getArtistLabel,
  getTitle,
  getMediaType,
} from "../../utils/mediaMetadataUtils.js";

// Describe test suite for SearchResults component
describe("SearchResults Redux and utility tests", () => {
  // Assign priors //

  //Set initial favourites state
  const initialFavState = [];

  //Sample song
  const sampleSong = {
    trackId: 101,
    mediaType: "song",
    artistName: "testArtist",
    albumName: "testAlbum",
    trackName: "testTrack",
    albumCover: "cover.jpg",
    releaseDate: "2022-05-15",
  };

  //Sample movie
  const sampleMovie = {
    trackId: 202,
    mediaType: "feature-movie",
    artistName: "directorName",
    trackName: "testMovie",
    albumCover: "movie.jpg",
    releaseDate: "2021-03-10",
  };

  //Sample podcast
  const samplePodcast = {
    trackId: 303,
    mediaType: "podcast",
    artistName: "podcastHost",
    albumName: "techTalk",
    trackName: "theBigScore",
    albumCover: "podcast.jpg",
    releaseDate: "2023-01-01",
  };

  // Define tests //

  //Test adding a media item to favourites
  test("Handle addFavourite action", () => {
    const action = addFavourite(sampleSong);
    const newState = favouritesReducer(initialFavState, action);
    expect(newState).toEqual([sampleSong]);
  });

  //Test getArtistLabel for various media types
  test("getArtistLabel returns correct labels", () => {
    expect(getArtistLabel("song")).toBe("Artist");
    expect(getArtistLabel("music-video")).toBe("Artist");
    expect(getArtistLabel("feature-movie")).toBe("Director");
    expect(getArtistLabel("podcast")).toBe("Host");
    expect(getArtistLabel("audiobook")).toBe("Author");
    expect(getArtistLabel("ebook")).toBe("Author");
    expect(getArtistLabel("tv-episode")).toBe(null);
    expect(getArtistLabel("software")).toBe("Developer");
    expect(getArtistLabel("unknown")).toBe("Artist");
  });

  //Test getTitle for various media types
  test("getTitle returns correct titles", () => {
    expect(getTitle(sampleSong)).toBe("testTrack");
    expect(getTitle(sampleMovie)).toBe("testMovie");
    expect(getTitle(samplePodcast)).toBe("techTalk");
  });

  //Test getMediaType for various media types
  test("getMediaType returns correct media type labels", () => {
    expect(getMediaType(sampleSong)).toBe("Music");
    expect(getMediaType(sampleMovie)).toBe("Movie");
    expect(getMediaType(samplePodcast)).toBe("Podcast");
  });
});
