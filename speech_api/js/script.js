const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.lang = 'en-US';
recognition.continuous = true; // Set to true for continuous listening
recognition.interimResults = true; // Set to true to get interim results
start = document.getElementById('startRecognition');
stop = document.getElementById('stopRecognition');
stop.disabled = true;
transcript = '';

recognition.onend = () => {
	console.log('Speech recognition ended.');
	start.disabled = false;
	stop.disabled = true;
};

recognition.onerror = (event) => {
	console.error('Speech recognition error:', event.error);
};

start.addEventListener('click', () => {
	recognition.start();
	start.disabled = true;
	stop.disabled = false;
	console.log('Listening...');
});

stop.addEventListener('click', () => {
	console.log('Stopping...');
	recognition.stop();
});

		
recognition.onresult = (event) => {
	// Get the most recent result based on the resultIndex
	const currentResult = event.results[event.resultIndex];
	const interimTranscript = '';

	// Check if the result is final
	if (currentResult.isFinal) {
	  // Concatenate all final transcripts
	  let finalTranscript = '';
	  for (let i = event.resultIndex; i < event.results.length; ++i) {
		finalTranscript += event.results[i][0].transcript;
	  }
	  transcript += finalTranscript + '. ';

	} else {
	  // Handle interim (temporary) results
	  const interimTranscript = currentResult[0].transcript;
	}
    setText(interimTranscript);
};

function setText(text = '') {
	document.getElementById('output').innerHTML = transcript + text;
}