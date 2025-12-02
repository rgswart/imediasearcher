// src/utils/mediaMetadataUtils.js //

// Define functions for generating appropriate media labels based on media type //

// Attributor label function
export const getArtistLabel = (mediaType) => {
  switch (mediaType) {
    case "feature-movie":
      return "Director";
    case "podcast":
      return "Host";
    case "tv-episode":
      return null;
    case "song":
    case "music-video":
      return "Artist";
    case "ebook":
    case "audiobook":
      return "Author";
    case "software":
      return "Developer";
    default:
      return "Artist";
  }
};

//Title/album label function
export const getTitle = (item) => {
  switch (item.mediaType) {
    case "song":
    case "music-video":
    case "feature-movie":
      return item.trackName || item.albumName;
    case "tv-episode":
      return item.albumName + ": " + item.trackName;
    default:
      return item.albumName;
  }
};

//Media type label function
export const getMediaType = (item) => {
  switch (item.mediaType) {
    case "song":
      return "Music";
    case "music-video":
      return "Music Video";
    case "feature-movie":
      return "Movie";
    case "tv-episode":
      return "TV Show";
    case "podcast":
      return "Podcast";
    case "audiobook":
      return "Audiobook";
    case "ebook":
      return "Ebook";
    case "software":
      return "Software";
    default:
      return item.mediaType;
  }
};

//Label for compact favourites menu
export const getCompactLabel = (fav) => {
  switch (fav.mediaType) {
    case "feature-movie":
      return fav.albumName + ": Directed by " + fav.artistName;
    case "podcast":
      return fav.albumName + " - " + fav.artistName;
    case "tv-episode":
      return fav.albumName + ": " + fav.trackName;
    case "song":
    case "music-video":
      return fav.trackName + " - " + fav.artistName;
    case "ebook":
    case "audiobook":
      return fav.albumName + " - " + fav.artistName;
    case "software":
      return fav.albumName + " - " + fav.artistName;
    default:
      return fav.albumName + " - " + fav.artistName;
  }
};
