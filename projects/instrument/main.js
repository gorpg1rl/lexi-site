
let keyDisplay = document.querySelector(".key-display");
let synth;


async function playSound(event) {
  // Start the audio system after a key is pressed
  await Tone.start();


  // Create the synthesizer after the first key press
  if (!synth) {
    synth = new Tone.MonoSynth().toDestination();
  }


  // Store the key that was pressed
  let key = event.key.toLowerCase();


  // Display the key on the page
  keyDisplay.textContent = key;


  // Play a different note for each key
  if (key === "a, b, c, d, e, f, g") {
    synth.triggerAttackRelease("C#2", "8n");
  }

  else if (key === "h, i, j, k, l, m, n") {
    synth.triggerAttackRelease("D4", "8n");
  }

  else if (key === "o, p, q, r, s, t, u") {
    synth.triggerAttackRelease("A4", "8n");
  }

  else if (key === "v, w, x, y, z") {
    synth.triggerAttackRelease("C5", "8n");
  }
}

// Listen for a keyboard press anywhere on the page
document.addEventListener("keydown", playSound);