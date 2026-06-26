# YT Speed Master Pro

YT Speed Master Pro is a lightweight Chrome extension that allows users to override YouTube's default playback speed limits, unlocking playback speeds from **1x up to 16x**.

## Features
*   **Fast Selection:** Choose any integer speed from 1x to 16x.
*   **Simple UI:** A clean, dark-themed popup interface.
*   **Easy Integration:** Works directly on any YouTube video page.

## Installation

1.  **Clone or Download** this repository to your local machine.
2.  Open Google Chrome and navigate to `chrome://extensions/`.
3.  Enable **Developer mode** in the top right corner.
4.  Click the **Load unpacked** button in the top left.
5.  Select the folder where you downloaded/cloned this project.
6.  Open any YouTube video and click the extension icon to set your desired speed!

## How it Works
This extension uses the Chrome `scripting` API to inject JavaScript into the active YouTube tab. It specifically targets the HTML5 `<video>` element and modifies its `playbackRate` property based on the button clicked in the popup.

## License
This project is open-source and available for anyone to use or modify.
