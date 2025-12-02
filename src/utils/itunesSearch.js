// src/utils/itunesSearch.js //

//Import axios
import axios from "axios";

// Define search function
export const searchMedia = async (term, media) => {
  //If no "term" or "media" present...
  if (!term || !media) {
    console.error('Missing "term" or "media" query parameters.');
    //Provide an early return, and throw an error
    throw new Error('Both "term" and "media" query parameters are required.');
  }

  //If no early return, then log what request is being made
  console.log(`Making search request with term "${term}" and media "${media}"`);

  try {
    // Dynamically create the params object based on the media type
    let params = { term: term, media: media, country: "us" };

    //Get request to itunes app
    const response = await axios.get("https://itunes.apple.com/search", {
      params,
    });

    //Map response object to variable "mappedResult"
    const mappedResult = response.data.results.map((result) => {
      //Extract type of media
      const mediaType = result.kind || result.wrapperType || "unknown";

      //Set default values
      let albumName =
        result.collectionCensoredName ||
        result.collectionName ||
        result.trackName ||
        "Unknown Title";
      let artistName = result.artistName || "Unknown Creator";
      let trackName = null;

      //Assign properties based on mediaType
      if (mediaType === "song" || mediaType === "music-video") {
        albumName = result.collectionName || "Unknown Album";
        artistName = result.artistName || "Unknown Artist";
        trackName = result.trackName || "Unknown Song";
      } else if (mediaType === "audiobook") {
        albumName = result.collectionCensoredName || "Unknown Audiobook";
        artistName = result.artistName || "Unknown Author";
      } else if (mediaType === "tv-episode") {
        albumName =
          result.collectionCensoredName ||
          result.collectionName ||
          "Unknown TV Show";
        trackName = result.trackCensoredName || result.trackName || null;
      } else if (mediaType === "feature-movie") {
        albumName = result.trackName || "Unknown Movie";
        artistName = result.artistName || "Unknown Director";
      } else if (mediaType === "podcast") {
        albumName = result.collectionName || "Unknown Podcast";
        artistName = result.artistName || "Unknown Host";
      }

      //return the object as "mappedResult"
      return {
        albumName,
        artistName,
        trackName,
        albumCover: result.artworkUrl100,
        releaseDate: result.releaseDate,
        trackId: result.trackId || result.collectionId || result.artistId,
        mediaType,
      };
    });

    //Return the mapped results
    return mappedResult;

    //Error handling
  } catch (error) {
    if (error.response) {
      console.error("Search API error response:", error.response.data);
    } else if (error.request) {
      console.error("Search API error request:", error.request);
    } else {
      console.error("Search API unknown error:", error.message);
    }
    throw new Error("Failed to fetch data from API");
  }
};
