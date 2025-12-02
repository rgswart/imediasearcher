// src/tests/utils/mediaMetadataUtils.test.js //

// Imports //

//Import utility functions to test
import {
  getArtistLabel,
  getTitle,
  getMediaType,
  getCompactLabel,
} from "../../utils/mediaMetadataUtils";

//Describe a test suite for getArtistLabel
describe("getArtistLabel", () => {
  // Define tests //

  //Define a suite of mock getArtistLabel function tests
  test('returns "Director" for feature-movie', () => {
    expect(getArtistLabel("feature-movie")).toBe("Director");
  });

  test('returns "Host" for podcast', () => {
    expect(getArtistLabel("podcast")).toBe("Host");
  });

  test("returns null for tv-episode", () => {
    expect(getArtistLabel("tv-episode")).toBeNull();
  });

  //Fall back test (defaults)

  test("returns default label for unknown media type", () => {
    expect(getArtistLabel("unknown-type")).toBe("Artist");
  });
});

//Describe a test suite for getTitle
describe("getTitle", () => {
  // Define tests //

  //Define a suite of mock getTitle label function tests
  test("returns trackName for song", () => {
    // Assign priors //

    //set item object to be...
    const item = {
      mediaType: "song",
      trackName: "Hey Jude",
      albumName: "Album",
    };
    expect(getTitle(item)).toBe("Hey Jude");
  });

  test("returns formatted string for tv-episode", () => {
    // Assign priors //

    //set item object to be...
    const item = {
      mediaType: "tv-episode",
      trackName: "Episode 1",
      albumName: "Season 1",
    };
    expect(getTitle(item)).toBe("Season 1: Episode 1");
  });

  //Fall back test (defaults)

  test("falls back to albumName when no trackName", () => {
    // Assign priors //

    //set item object to be...
    const item = { mediaType: "ebook", albumName: "Book Title" };
    expect(getTitle(item)).toBe("Book Title");
  });
});

//Describe a test suite for getMediaType
describe("getMediaType", () => {
  // Define tests //

  //Define a suite of mock getMediaType label function tests
  test("returns label for known mediaType", () => {
    expect(getMediaType({ mediaType: "audiobook" })).toBe("Audiobook");
  });

  //Fall back test (defaults)

  test("fall back to raw mediaType for unknown type", () => {
    expect(getMediaType({ mediaType: "document" })).toBe("document");
  });
});

//Describe a test suite for getCompactLabel
describe("getCompactLabel", () => {
  // Define tests //

  //Define a suite of mock getCompactLabel function tests
  test("formats podcast correctly", () => {
    const fav = {
      mediaType: "podcast",
      albumName: "The John Doe Show with John Doe",
      artistName: "John Doe",
    };
    expect(getCompactLabel(fav)).toBe(
      "The John Doe Show with John Doe - John Doe"
    );
  });

  test("formats tv-episode correctly", () => {
    const fav = {
      mediaType: "tv-episode",
      albumName: "Show",
      trackName: "Episode",
    };
    expect(getCompactLabel(fav)).toBe("Show: Episode");
  });

  //Fall back test (defaults)

  test("falls back to default formatting", () => {
    const fav = {
      mediaType: "weird",
      albumName: "Album",
      artistName: "Someone",
    };
    expect(getCompactLabel(fav)).toBe("Album - Someone");
  });
});
