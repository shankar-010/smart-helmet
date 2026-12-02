
// // Initial dashboard values
// const photos = [];
// const videos = [];

// function updateDashboard() {
//   document.getElementById("photoCount").textContent =
//     photos.length;

//   document.getElementById("videoCount").textContent =
//     videos.length;

//   const allMedia = [...photos, ...videos];

//   document.getElementById("latestCapture").textContent =
//     allMedia.length > 0
//       ? allMedia[allMedia.length - 1].time
//       : "--";
// }

// updateDashboard();



const photos = [];
const videos = [];

const photoInput = document.getElementById("photoInput");
const videoInput = document.getElementById("videoInput");

function updateDashboard() {
  document.getElementById("photoCount").textContent = photos.length;
  document.getElementById("videoCount").textContent = videos.length;

  const allMedia = [...photos, ...videos];

  document.getElementById("latestCapture").textContent =
    allMedia.length
      ? new Date(
          Math.max(...allMedia.map(item => item.timestamp.getTime()))
        ).toLocaleString()
      : "--";
}

function renderPhotos() {
  const gallery = document.getElementById("photoGallery");
  gallery.innerHTML = "";

  if (!photos.length) {
    gallery.innerHTML = '<p class="empty">No photos uploaded yet.</p>';
    return;
  }

  photos.forEach(photo => {
    const card = document.createElement("div");
    card.className = "media-card";

    const image = document.createElement("img");
    image.src = photo.url;
    image.alt = photo.name;

    const info = document.createElement("div");
    info.className = "media-info";

    const name = document.createElement("h3");
    name.textContent = photo.name;

    const time = document.createElement("p");
    time.textContent = photo.timestamp.toLocaleString();

    info.append(name, time);
    card.append(image, info);
    gallery.appendChild(card);
  });
}

function renderVideos() {
  const gallery = document.getElementById("videoGallery");
  gallery.innerHTML = "";

  if (!videos.length) {
    gallery.innerHTML = '<p class="empty">No videos uploaded yet.</p>';
    return;
  }

  videos.forEach(video => {
    const card = document.createElement("div");
    card.className = "media-card";

    const player = document.createElement("video");
    player.src = video.url;
    player.controls = true;

    const info = document.createElement("div");
    info.className = "media-info";

    const name = document.createElement("h3");
    name.textContent = video.name;

    const time = document.createElement("p");
    time.textContent = video.timestamp.toLocaleString();

    info.append(name, time);
    card.append(player, info);
    gallery.appendChild(card);
  });
}

// Load saved photos from Supabase through our backend API
async function loadCloudPhotos() {
  try {
    const response = await fetch("/api/media");

    if (!response.ok) {
      throw new Error("Could not load saved photos");
    }

    const media = await response.json();

    photos.length = 0;

    media
      .filter(item => item.file_type === "photo")
      .forEach(item => {
        photos.push({
          name: item.file_name,
          url: item.url,
          timestamp: new Date(item.captured_at)
        });
      });

    renderPhotos();
    updateDashboard();

  } catch (error) {
    console.error("Photo loading error:", error);
  }
}

// Keep manual photo previews for testing
photoInput.addEventListener("change", event => {
  Array.from(event.target.files).forEach(file => {
    photos.push({
      name: file.name,
      url: URL.createObjectURL(file),
      timestamp: new Date()
    });
  });

  renderPhotos();
  updateDashboard();
  event.target.value = "";
});

// Keep manual video previews for testing
videoInput.addEventListener("change", event => {
  Array.from(event.target.files).forEach(file => {
    videos.push({
      name: file.name,
      url: URL.createObjectURL(file),
      timestamp: new Date()
    });
  });

  renderVideos();
  updateDashboard();
  event.target.value = "";
});

renderPhotos();
renderVideos();
updateDashboard();
loadCloudPhotos();


async function loadSOSAlerts() {
  const container = document.getElementById("sosAlerts");

  try {
    const response = await fetch("/api/sos");

    if (!response.ok) {
      throw new Error("Could not load SOS alerts");
    }

    const alerts = await response.json();

    if (alerts.length === 0) {
      container.textContent = "No emergency alerts yet.";
      return;
    }

    container.innerHTML = "";

    alerts.forEach(alert => {
      const card = document.createElement("div");

      card.style.padding = "15px";
      card.style.margin = "10px 0";
      card.style.border = "1px solid #ddd";
      card.style.borderRadius = "8px";

      card.innerHTML = `
        <h3>🚨 SOS Emergency</h3>
        <p>Worker: ${alert.worker_id}</p>
        <p>Message: ${alert.message}</p>
        <p>Time: ${new Date(alert.created_at).toLocaleString()}</p>
      `;

      container.appendChild(card);
    });

  } catch (error) {
    container.textContent = error.message;
    console.error(error);
  }
}

loadSOSAlerts();
setInterval(loadSOSAlerts, 10000);