document.addEventListener('DOMContentLoaded', function () {
  const container = document.getElementById('button-container');

  // Loop to create buttons from 1x to 16x
  for (let i = 1; i <= 16; i++) {
    const btn = document.createElement('button');
    btn.innerText = i + 'x';
    
    btn.addEventListener('click', async () => {
      // Find the current tab the user is on
      let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

      // Run code inside that tab
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: (speedValue) => {
          const video = document.querySelector('video');
          if (video) {
            video.playbackRate = speedValue;
            console.log("Speed set to: " + speedValue);
          } else {
            alert("No video found on this page!");
          }
        },
        args: [i] // Send the loop number 'i' into the function above
      });
    });

    container.appendChild(btn);
  }
});