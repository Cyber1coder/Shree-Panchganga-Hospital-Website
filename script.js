const container = document.getElementById("videoContainer");
const videos = JSON.parse(localStorage.getItem("videos")) || [];

videos.forEach(v => {
    container.innerHTML += `
        <div class="event-card">
            <h4>${v.title}</h4>

            <a 
              href="https://www.youtube.com/watch?v=${v.id}" 
              target="_blank" 
              class="video-box"
            >
                <img 
                  src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" 
                  alt="Video Thumbnail"
                >
                <div class="play-btn">▶</div>
            </a>
        </div>
    `;
});
