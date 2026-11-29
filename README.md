# 🎸 SL-2 Pattern Creator

Editor of patterns of the mysterious BOSS SL2 pedal that I like so mush. Some projets cover this topic, but I provide some tools to test the basic configuration before importation of TSL file (wait for it... an oscillator).

## Description

A free, open-source web editor for the **Boss SL-2 Slicer** pedal. Create, preview, and export your custom slicing patterns directly from your browser!

## Live Demo

**[Try the SL-2 Pattern Creator here](https://Labrikman.github.io/sl2-pattern-creator)**

## Features

- **Visual Sequencer:** Edit Channel 1 & 2 steps intuitively (volume, pitch, filter, length).
- **Real-time Audio Preview:** Hear your patterns instantly directly in the browser thanks to the Web Audio API.
- **TSL Import/Export:** Seamlessly load and save `.tsl` files fully compatible with Boss Tone Studio.
- **Global FX Control:** Tweak advanced routing, Mixer, Compressor, EQ, Noise Suppressor, and modulation effects (Phaser, Flanger, Tremolo).
- **Pattern Randomizer:** Instantly generate new rhythmic ideas and effects combinations.

### How to Contribute a Preset

Got a killer slicing pattern or ambient swell you want to share with the world? We'd love to add it to the built-in "Community Presets" dropdown! 

Here is how you can submit your own `.tsl` patch:

1. **Export your patch:** Use the "EXPORT .TSL" button in the app to save your creation. Make sure it has a descriptive name!
2. **Upload the file:** Place your new `.tsl` file inside the `public/presets/` folder of this repository.
3. **Update the index:** Open the `src/presets/presets-manager.js` file and add your preset to the list. Please follow the exact JSON format:
   ```json
   [
      { label: "FIRST_PRESET", url: process.env.PUBLIC_URL + "/presets/first_preset.tsl" },
      { label: "pattern-interesting", url: process.env.PUBLIC_URL + "/presets/pattern-interesting.tsl" },
   ]
   ```

## Tech Stack

- **React:** UI and component state management.
- **Web Audio API:** Custom synthesis, envelope following, and real-time DSP.
- **JavaScript:** TSL hex data parsing and formatting.

## Local Installation

If you want to run this project locally or contribute to the code:

1. Clone the repository:
   ```bash
   git clone [https://github.com/Labrikman/sl2-pattern-creator.git](https://github.com/Labrikman/sl2-pattern-creator.git)
   ```

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

## Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check the issues page if you want to contribute.

## License

This project is MIT licensed. Built with ❤️ for the synth & guitar community.

## Disclaimer & Trademarks

This project (**SL-2 Pattern Creator**) is an independent web utility for designing step and pitch-shift patterns inspired by slicer-style rhythm effects.

* **No Affiliation:** This project is **not** affiliated with, sponsored by, or endorsed by **Roland Corporation** or **BOSS**.
* **Trademarks:** *BOSS* and *SL-2* (as well as *Slicer*) are trademarks or registered trademarks of Roland Corporation. Any reference to them is strictly descriptive and used to indicate compatibility or stylistic inspiration.
* **User Patterns & Audio:** Patterns created or exported with this tool are generated by the user. Users are responsible for ensuring they respect applicable copyrights when recreating or sharing melodies, riffs, or themes from existing works.

## License

This source code is released under the **MIT License** (see the `LICENSE` file in this repository). Third-party libraries remain governed by their respective open-source licenses.

# Happy hacking and weird creation
