document.getElementById('convert-btn').addEventListener('click', () => {
    const inputText = document.getElementById('text-input').value;
    const words = inputText.split(' ');
    const imageContainer = document.getElementById('image-container');
    imageContainer.innerHTML = ''; // Clear previous images

    words.forEach(word => {
        const wordImage = `${word}.jpg`; // Assuming your image format is .jpg
        const imgPath = `/static/images/${wordImage}`; // Use relative path

        // Create an image element for the word
        const imgElement = document.createElement('img');
        imgElement.src = imgPath;

        imgElement.onload = () => {
            imageContainer.appendChild(imgElement); // Add image to container if it loads
        };

        imgElement.onerror = () => {
            // If the word image does not exist, iterate over each character
            for (let char of word) {
                const charImage = `${char.toLowerCase()}.jpg`; // Adjust for alphabet images
                const charImgPath = `/static/images/${charImage}`; // Use relative path

                const charImgElement = document.createElement('img');
                charImgElement.src = charImgPath;

                charImgElement.onload = () => {
                    imageContainer.appendChild(charImgElement); // Add character image to container
                };
            }
        };
    });
});
