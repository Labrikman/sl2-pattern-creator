// --- PRESETS MANAGMENT
const COMMUNITY_PRESETS = [
  { label: "--- Select a Community Preset ---", url: "" },
  {
    label: "STRANGER-THINKS",
    url: process.env.PUBLIC_URL + "/presets/stranger-thinks.tsl",
  },
  {
    label: "KNIGHT-Driver",
    url: process.env.PUBLIC_URL + "/presets/knight-driver.tsl",
  },
  {
    label: "BLUE-SUNDAY",
    url: process.env.PUBLIC_URL + "/presets/blue-sunday.tsl",
  },
  // add your preset here by uploading a .tsl file to the /public/presets folder and adding an entry in this array with the correct URL (the filename must be lowercase and without spaces for the URL) !
];
export { COMMUNITY_PRESETS };
