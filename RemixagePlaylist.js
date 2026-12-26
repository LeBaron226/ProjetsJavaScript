const playlists = [
  [
    {
      trackId: "trk101",
      artist: "Velvet Comet",
      title: "Crimson Afterglow",
      votes: 5,
      bpm: 122
    },
    {
      trackId: "trk102",
      artist: "Neon Harbor",
      title: "Static Horizon",
      votes: 2,
      bpm: 108
    },
    {
      trackId: "trk103",
      artist: "Lunar Arcade",
      title: "Midnight Frequency",
      votes: 4,
      bpm: 128
    }
  ],
  [
    {
      trackId: "trk201",
      artist: "Solar Echo",
      title: "Glass Skyline",
      votes: 3,
      bpm: 115
    },
    {
      trackId: "trk202",
      artist: "Velvet Comet",
      title: "Satellite Hearts",
      votes: 6,
      bpm: 124
    }
  ]
];

function flattenPlaylists(tab) {
  if(Array.isArray(tab) === false) {
    return []
  };
  let result = [];
  for (let i = 0; i < tab.length; i++) {
    for (let j = 0; j < tab[i].length; j++) {
      tab[i][j].source = [i, j];
      result.push(tab[i][j]);
    };
  };
  return result
};
//console.log(flattenPlaylists(playlists));
//console.log(".......");

function scoreTracks(tabs) {
  let result = [];
  for (let tab of tabs) {
    tab.score = tab.votes * 10 -(Math.abs(tab.bpm - 120));
    result.push(tab);
  };
  return result
};
//console.log(scoreTracks(flattenPlaylists(playlists)));
//console.log(".......");

function dedupeTracks(tabs) {
  let result = [];
  first: for (let tab of tabs) {
    for (let res of result) {
      if (tab.trackId === res.trackId) {
        continue first
      };
    };
    result.push(tab);
  };
  return result
};
//console.log(dedupeTracks(scoreTraks(flattenPlaylists(playlists))));
//console.log("......");

function enforceArtistQuota(tabs, occurence) {
  let result = [];
  let newTabs = [...tabs];
  let occu;
  first: for (let i = 0; i < newTabs.length; i++) {
    for (let res of result) {
      if (res.artist === newTabs[i].artist) {
        continue first
      };
    };
    result.push(newTabs[i]);
    occu = 1;
    for (let j = i + 1; j < newTabs.length; j++) {
      if (newTabs[i].artist === newTabs[j].artist && occu < occurence) {
        result.push(newTabs[j]);
        occu++
      };
    };
  };
  
  return result
};
console.log(enforceArtistQuota(scoreTracks(flattenPlaylists(playlists)), 1));
console.log("......");

function buildSchedule(tabs) {
  let result = [];
  let index = 1;
  for (let tab of tabs) {
    result.push({slot: index, trackId: tab.trackId});
    index++
  };
  return result
};
//console.log(buildSchedule(enforceArtistQuota(scoreTracks(flattenPlaylists(playlists)), 1)));
//console.log("....");

function remixPlaylist(tabs, occurence) {
  let flat = flattenPlaylists(tabs);
  let score = scoreTracks(flat);
  let dedupe = dedupeTracks(score);
  let quota = enforceArtistQuota(dedupe, occurence);
  let build = buildSchedule(quota);
  return build;
};
//console.log(remixPlaylist(playlists, 1));

function enforceArtistQuota(tracks, maxOccurrences) {
  const counts = {};
  const result = [];

  for (const track of tracks) {
    const count = counts[track.artist] || 0;

    if (count < maxOccurrences) {
      result.push(track);
      counts[track.artist] = count + 1;
    }
  }

  return result;
};
console.log(enforceArtistQuota(scoreTracks(flattenPlaylists(playlists)), 1));