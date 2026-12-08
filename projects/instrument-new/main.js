
let keyDisplay = document.querySelector(".key-display");
let synth;


async function playSound(event) {
  // Start the audio system after a key is pressed
  await Tone.start();


  // Create the synthesizer after the first key press
  if (!synth) {
    synth = new Tone.MetalSynth().toDestination();
  }


  // Store the key that was pressed
  let key = event.key.toLowerCase();


  // Display the key on the page
  keyDisplay.textContent = key;


  // Play a different note for each key

synth.triggerAttackRelease('3n', 0)
synth.triggerAttackRelease('8n', '4n')
synth.triggerAttackRelease('6n', '1n')

  if (key === "a") {
    synth.triggerAttackRelease("1n");
  }

  else if (key === "b") {
    synth.triggerAttackRelease("4n");
  }

  else if (key === "c") {
    synth.triggerAttackRelease("6n");
  }

  else if (key === "d") {
    synth.triggerAttackRelease("1n");
  }
}

// Listen for a keyboard press anywhere on the page
document.addEventListener("keydown", playSound);