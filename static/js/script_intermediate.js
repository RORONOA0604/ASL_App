// List of word images to display
const words = ['hi', 'me', 'see_you_later'];  // Add your words here corresponding to the images
let currentWordIndex = 0;
const wordImageElement = document.getElementById('alphabet-image');

// Next button click event to change word image
document.getElementById('next-btn').addEventListener('click', () => {
    currentWordIndex = (currentWordIndex + 1) % words.length;
    const nextWord = words[currentWordIndex];
    wordImageElement.src = `/static/images/${nextWord}.jpg`;  // Make sure these images exist in the directory
});

// Webcam and word recognition setup for the intermediate model
const videoElement = document.createElement('video');
const canvasElement = document.getElementById('camera-canvas');
const canvasCtx = canvasElement.getContext('2d');

// Set up MediaPipe hands (similar to the beginner page)
navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
    videoElement.srcObject = stream;
    videoElement.play();

    // Draw the video stream on the canvas
    videoElement.addEventListener('loadeddata', () => {
        canvasElement.width = videoElement.videoWidth;
        canvasElement.height = videoElement.videoHeight;
        drawVideoToCanvas();
    });
});

function drawVideoToCanvas() {
    canvasCtx.drawImage(videoElement, 0, 0, canvasElement.width, canvasElement.height);
    // Add your hand recognition or MediaPipe processing here if needed

    requestAnimationFrame(drawVideoToCanvas);
}

// Load the video feed for the intermediate page
document.getElementById('camera-video').src = "/video_feed_intermediate";

// Function to display predicted word (based on model output)
function displayPredictedWord(predictedWord) {
    const recognitionTextElement = document.getElementById('recognizing-text');
    recognitionTextElement.textContent = `Recognized Word: ${predictedWord}`;
}
