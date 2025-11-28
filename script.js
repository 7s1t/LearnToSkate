// load JSON data
fetch('data.json')
    .then(response => response.json())
    .then(data => {
        console.log("Checking container:", document.getElementById('button-container')); // check if data loads
        if (document.getElementById('button-container')) {
            loadButtons(data.videos); // load buttons on index page
        }
        if (document.getElementById('video-player')) {
            loadVideo(data.videos); // load video on video page
        }
    });

// generate buttons from data
function loadButtons(videos) {
    const container = document.getElementById('button-container');
    console.log("Container:", container); // check if container exists
    console.log("Videos:", videos); // check videos array
    
    videos.forEach(video => {
        console.log("Creating button for:", video.title); // check loop
        const button = document.createElement('button');
        button.className = 'image-button';
        button.onclick = () => window.location.href = `trick_page.html?id=${video.id}`; // navigate with ID
        container.appendChild(button);
    });
}

// load video based on URL parameter
function loadVideo(videos) {
    const urlParams = new URLSearchParams(window.location.search); // get URL params
    const videoId = parseInt(urlParams.get('id')); // extract ID
    const video = videos.find(v => v.id === videoId); // find matching video
    
    if (video) {
        document.getElementById('video-title').textContent = video.title;
        document.getElementById('video-description').textContent = video.description;
        document.getElementById('video-player').src = video.videoFile;
    }
}