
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



// const photos = [];
// const videos = [];

// const photoInput = document.getElementById("photoInput");
// const videoInput = document.getElementById("videoInput");

// function updateDashboard() {
//   document.getElementById("photoCount").textContent = photos.length;
//   document.getElementById("videoCount").textContent = videos.length;

//   const allMedia = [...photos, ...videos];

//   document.getElementById("latestCapture").textContent =
//     allMedia.length
//       ? new Date(
//           Math.max(...allMedia.map(item => item.timestamp.getTime()))
//         ).toLocaleString()
//       : "--";
// }

// function renderPhotos() {
//   const gallery = document.getElementById("photoGallery");
//   gallery.innerHTML = "";

//   if (!photos.length) {
//     gallery.innerHTML = '<p class="empty">No photos uploaded yet.</p>';
//     return;
//   }

//   photos.forEach(photo => {
//     const card = document.createElement("div");
//     card.className = "media-card";

//     const image = document.createElement("img");
//     image.src = photo.url;
//     image.alt = photo.name;

//     const info = document.createElement("div");
//     info.className = "media-info";

//     const name = document.createElement("h3");
//     name.textContent = photo.name;

//     const time = document.createElement("p");
//     time.textContent = photo.timestamp.toLocaleString();

//     info.append(name, time);
//     card.append(image, info);
//     gallery.appendChild(card);
//   });
// }

// function renderVideos() {
//   const gallery = document.getElementById("videoGallery");
//   gallery.innerHTML = "";

//   if (!videos.length) {
//     gallery.innerHTML = '<p class="empty">No videos uploaded yet.</p>';
//     return;
//   }

//   videos.forEach(video => {
//     const card = document.createElement("div");
//     card.className = "media-card";

//     const player = document.createElement("video");
//     player.src = video.url;
//     player.controls = true;

//     const info = document.createElement("div");
//     info.className = "media-info";

//     const name = document.createElement("h3");
//     name.textContent = video.name;

//     const time = document.createElement("p");
//     time.textContent = video.timestamp.toLocaleString();

//     info.append(name, time);
//     card.append(player, info);
//     gallery.appendChild(card);
//   });
// }

// // Load saved photos from Supabase through our backend API
// async function loadCloudPhotos() {
//   try {
//     const response = await fetch("/api/media");

//     if (!response.ok) {
//       throw new Error("Could not load saved photos");
//     }

//     const media = await response.json();

//     photos.length = 0;

//     media
//       .filter(item => item.file_type === "photo")
//       .forEach(item => {
//         photos.push({
//           name: item.file_name,
//           url: item.url,
//           timestamp: new Date(item.captured_at)
//         });
//       });

//     renderPhotos();
//     updateDashboard();

//   } catch (error) {
//     console.error("Photo loading error:", error);
//   }
// }




// async function loadCloudVideos() {
//   try {
//     const response = await fetch("/api/media");

//     if (!response.ok) {
//       throw new Error("Could not load saved videos");
//     }

//     const media = await response.json();

//     videos.length = 0;

//     media
//       .filter(item => item.file_type === "video")
//       .forEach(item => {
//         videos.push({
//           name: item.file_name,
//           url: item.url,
//           timestamp: new Date(item.captured_at)
//         });
//       });

//     renderVideos();
//     updateDashboard();

//   } catch (error) {
//     console.error("Video loading error:", error);
//   }
// }



// // Keep manual photo previews for testing
// photoInput.addEventListener("change", event => {
//   Array.from(event.target.files).forEach(file => {
//     photos.push({
//       name: file.name,
//       url: URL.createObjectURL(file),
//       timestamp: new Date()
//     });
//   });

//   renderPhotos();
//   updateDashboard();
//   event.target.value = "";
// });

// // Keep manual video previews for testing
// videoInput.addEventListener("change", event => {
//   Array.from(event.target.files).forEach(file => {
//     videos.push({
//       name: file.name,
//       url: URL.createObjectURL(file),
//       timestamp: new Date()
//     });
//   });

//   renderVideos();
//   updateDashboard();
//   event.target.value = "";
// });

// renderPhotos();
// renderVideos();
// updateDashboard();
// loadCloudPhotos();
// loadCloudVideos();


// async function loadSOSAlerts() {
//   const container = document.getElementById("sosAlerts");

//   try {
//     const response = await fetch("/api/sos");

//     if (!response.ok) {
//       throw new Error("Could not load SOS alerts");
//     }

//     const alerts = await response.json();

//     if (alerts.length === 0) {
//       container.textContent = "No emergency alerts yet.";
//       return;
//     }

//     container.innerHTML = "";

//     alerts.forEach(alert => {
//       const card = document.createElement("div");

//       card.style.padding = "15px";
//       card.style.margin = "10px 0";
//       card.style.border = "1px solid #ddd";
//       card.style.borderRadius = "8px";

//       card.innerHTML = `
//         <h3>🚨 SOS Emergency</h3>
//         <p>Worker: ${alert.worker_id}</p>
//         <p>Message: ${alert.message}</p>
//         <p>Time: ${new Date(alert.created_at).toLocaleString()}</p>
//       `;

//       container.appendChild(card);
//     });

//   } catch (error) {
//     container.textContent = error.message;
//     console.error(error);
//   }
// }

// loadSOSAlerts();
// setInterval(loadSOSAlerts, 10000);




// const photos = [];
// const videos = [];

// const videoInput = document.getElementById("videoInput");

// // UPDATE DASHBOARD
// function updateDashboard() {
//   document.getElementById("photoCount").textContent = photos.length;
//   document.getElementById("videoCount").textContent = videos.length;

//   const allMedia = [...photos, ...videos];

//   document.getElementById("latestCapture").textContent =
//     allMedia.length
//       ? new Date(
//           Math.max(...allMedia.map(item => item.timestamp.getTime()))
//         ).toLocaleString()
//       : "--";
// }

// // DELETE MEDIA - ONE CONFIRMATION ONLY
// // async function deleteMedia(id, name) {
// //   if (!confirm(`Are you sure you want to delete ${name}?`)) {
// //     return;
// //   }

// //   try {
// //     const response = await fetch(`/api/media/${id}`, {
// //       method: "DELETE"
// //     });

// //     const result = await response.json();

// //     if (!response.ok) {
// //       throw new Error(result.error || "Could not delete media");
// //     }

// //     await loadCloudMedia();
// //     alert("Media deleted successfully!");

// //   } catch (error) {
// //     console.error("Delete error:", error);
// //     alert(error.message);
// //   }
// // }




// async function deleteMedia(id, name) {
//   if (!confirm(`Are you sure you want to delete ${name}?`)) {
//     return;
//   }

//   try {
//     const response = await fetch(`/api/media?id=${encodeURIComponent(id)}`, {
//       method: "DELETE"
//     });

//     const result = await response.json();

//     if (!response.ok) {
//       throw new Error(result.error || "Could not delete media");
//     }

//     await loadCloudMedia();
//     alert("Media deleted successfully!");

//   } catch (error) {
//     console.error("Delete error:", error);
//     alert(error.message);
//   }
// }


// // CREATE DELETE BUTTON
// function addDeleteButton(info, item) {
//   if (!item.id) return;

//   const button = document.createElement("button");
//   button.className = "delete-button";
//   button.textContent = "🗑️ Delete";
//   button.type = "button";
//   button.addEventListener("click", () => {
//     deleteMedia(item.id, item.name);
//   });

//   info.appendChild(button);
// }

// // DISPLAY PHOTOS
// function renderPhotos() {
//   const gallery = document.getElementById("photoGallery");
//   gallery.innerHTML = "";

//   if (!photos.length) {
//     gallery.innerHTML = `
//       <div class="empty-state">
//         <div class="empty-icon">▧</div>
//         <h3>No photos uploaded yet</h3>
//         <p>Your captured photos will appear here.</p>
//       </div>`;
//     return;
//   }

//   photos.forEach(photo => {
//     const card = document.createElement("div");
//     card.className = "media-card";

//     const image = document.createElement("img");
//     image.src = photo.url;
//     image.alt = photo.name;
//     image.loading = "lazy";

//     const info = document.createElement("div");
//     info.className = "media-info";

//     const name = document.createElement("h3");
//     name.textContent = photo.name;

//     const time = document.createElement("p");
//     time.textContent = photo.timestamp.toLocaleString();

//     info.append(name, time);
//     addDeleteButton(info, photo);

//     card.append(image, info);
//     gallery.appendChild(card);
//   });
// }

// // DISPLAY VIDEOS
// function renderVideos() {
//   const gallery = document.getElementById("videoGallery");
//   gallery.innerHTML = "";

//   if (!videos.length) {
//     gallery.innerHTML = `
//       <div class="empty-state">
//         <div class="empty-icon purple-icon">▷</div>
//         <h3>No videos uploaded yet</h3>
//         <p>Your recorded videos will appear here.</p>
//       </div>`;
//     return;
//   }

//   videos.forEach(video => {
//     const card = document.createElement("div");
//     card.className = "media-card";

//     const player = document.createElement("video");
//     player.src = video.url;
//     player.controls = true;
//     player.preload = "metadata";
//     player.playsInline = true;

//     const info = document.createElement("div");
//     info.className = "media-info";

//     const name = document.createElement("h3");
//     name.textContent = video.name;

//     const time = document.createElement("p");
//     time.textContent = video.timestamp.toLocaleString();

//     info.append(name, time);
//     addDeleteButton(info, video);

//     card.append(player, info);
//     gallery.appendChild(card);
//   });
// }

// // LOAD PHOTOS AND VIDEOS FROM SUPABASE
// async function loadCloudMedia() {
//   try {
//     const response = await fetch("/api/media");

//     if (!response.ok) {
//       throw new Error("Could not load saved media");
//     }

//     const media = await response.json();

//     photos.length = 0;
//     videos.length = 0;

//     media.forEach(item => {
//       const mediaItem = {
//         id: item.id,
//         name: item.file_name,
//         url: item.url,
//         timestamp: new Date(item.captured_at)
//       };

//       if (item.file_type === "photo") {
//         photos.push(mediaItem);
//       } else if (item.file_type === "video") {
//         videos.push(mediaItem);
//       }
//     });

//     renderPhotos();
//     renderVideos();
//     updateDashboard();

//   } catch (error) {
//     console.error("Media loading error:", error);
//   }
// }

// // MANUAL VIDEO PREVIEW (LOCAL ONLY)
// if (videoInput) {
//   videoInput.addEventListener("change", event => {
//     Array.from(event.target.files).forEach(file => {
//       videos.push({
//         id: null,
//         name: file.name,
//         url: URL.createObjectURL(file),
//         timestamp: new Date()
//       });
//     });

//     renderVideos();
//     updateDashboard();
//     event.target.value = "";
//   });
// }

// // INITIAL LOAD
// renderPhotos();
// renderVideos();
// updateDashboard();
// loadCloudMedia();

// // SOS ALERTS
// async function loadSOSAlerts() {
//   const container = document.getElementById("sosAlerts");

//   try {
//     const response = await fetch("/api/sos");

//     if (!response.ok) {
//       throw new Error("Could not load SOS alerts");
//     }

//     const alerts = await response.json();

//     if (alerts.length === 0) {
//       container.textContent = "No emergency alerts yet.";
//       return;
//     }

//     container.innerHTML = "";

//     alerts.forEach(alert => {
//       const card = document.createElement("div");

//       card.style.padding = "15px";
//       card.style.margin = "10px 0";
//       card.style.border = "1px solid #ddd";
//       card.style.borderRadius = "8px";

//       const heading = document.createElement("h3");
//       heading.textContent = "🚨 SOS Emergency";

//       const worker = document.createElement("p");
//       worker.textContent = `Worker: ${alert.worker_id}`;

//       const message = document.createElement("p");
//       message.textContent = `Message: ${alert.message}`;

//       const time = document.createElement("p");
//       time.textContent =
//         `Time: ${new Date(alert.created_at).toLocaleString()}`;

//       card.append(heading, worker, message, time);
//       container.appendChild(card);
//     });

//   } catch (error) {
//     container.textContent = error.message;
//     console.error(error);
//   }
// }

// loadSOSAlerts();
// setInterval(loadSOSAlerts, 10000);



// ui up below




// const photos = [];
// const videos = [];

// const PAGE_SIZE = 3;

// let photoLimit = PAGE_SIZE;
// let videoLimit = PAGE_SIZE;
// let sosLimit = PAGE_SIZE;

// let sosAlertsData = [];
// let lastSOSId = null;// new3rd added 
// let sosFirstLoad = true;
// let knownMediaIds = new Set();  // new6th added two line
// let mediaFirstLoad = true; 


// const videoInput = document.getElementById("videoInput");

// // LOADING UI
// function showLoading(container, message = "Loading...") {
//   container.innerHTML = `
//     <div class="loading-state">
//       <span class="loading-spinner"></span>
//       <span>${message}</span>
//     </div>
//   `;
// }

// // EMPTY STATE
// function showEmpty(container, title, message, icon = "▧") {
//   container.innerHTML = `
//     <div class="empty-state">
//       <div class="empty-icon">${icon}</div>
//       <h3>${title}</h3>
//       <p>${message}</p>
//     </div>
//   `;
// }

// // DASHBOARD STATISTICS
// function updateDashboard() {
//   document.getElementById("photoCount").textContent = photos.length;
//   document.getElementById("videoCount").textContent = videos.length;

//   const allMedia = [...photos, ...videos];

//   document.getElementById("latestCapture").textContent =
//     allMedia.length
//       ? new Date(
//           Math.max(...allMedia.map(item => item.timestamp.getTime()))
//         ).toLocaleString()
//       : "--";
// }

// // DELETE MEDIA
// async function deleteMedia(id, name, button) {
//   if (!confirm(`Are you sure you want to delete ${name}?`)) {
//     return;
//   }

//   button.disabled = true;

//   try {
//     const response = await fetch(
//       `/api/media?id=${encodeURIComponent(id)}`,
//       { method: "DELETE" }
//     );

//     const result = await response.json();

//     if (!response.ok) {
//       throw new Error(result.error || "Could not delete media");
//     }

//     await loadCloudMedia();
//     alert("Media deleted successfully!");

//   } catch (error) {
//     console.error("Delete error:", error);
//     alert(error.message);
//     button.disabled = false;
//   }
// }

// // DELETE ICON BUTTON
// function addDeleteButton(info, item) {
//   if (!item.id) return;

//   const button = document.createElement("button");

//   button.className = "delete-button";
//   button.type = "button";
//   button.textContent = "🗑";
//   button.title = "Delete media";
//   button.setAttribute("aria-label", "Delete media");

//   button.addEventListener("click", () => {
//     deleteMedia(item.id, item.name, button);
//   });

//   info.appendChild(button);
// }

// // SHOW MORE BUTTON
// function addShowMoreButton(container, total, visible, onClick) {
//   if (visible >= total) return;

//   const wrap = document.createElement("div");
//   wrap.className = "show-more-wrap";

//   const button = document.createElement("button");
//   button.className = "show-more-button";
//   button.type = "button";
//   button.textContent = `Show more (${total - visible} remaining)`;

//   button.addEventListener("click", onClick);

//   wrap.appendChild(button);
//   container.appendChild(wrap);
// }

// // PHOTO CARD
// function createPhotoCard(photo) {
//   const card = document.createElement("article");
//   card.className = "media-card";

//   const image = document.createElement("img");
//   image.src = photo.url;
//   image.alt = photo.name;
//   image.loading = "lazy";

//   const info = document.createElement("div");
//   info.className = "media-info";

//   const name = document.createElement("h3");
//   name.textContent = photo.name;

//   const time = document.createElement("p");
//   time.textContent = photo.timestamp.toLocaleString();

//   info.append(name, time);
//   addDeleteButton(info, photo);

//   card.append(image, info);

//   return card;
// }

// // VIDEO CARD
// function createVideoCard(video) {
//   const card = document.createElement("article");
//   card.className = "media-card";

//   const player = document.createElement("video");
//   player.src = video.url;
//   player.controls = true;
//   player.preload = "metadata";
//   player.playsInline = true;

//   const info = document.createElement("div");
//   info.className = "media-info";

//   const name = document.createElement("h3");
//   name.textContent = video.name;

//   const time = document.createElement("p");
//   time.textContent = video.timestamp.toLocaleString();

//   info.append(name, time);
//   addDeleteButton(info, video);

//   card.append(player, info);

//   return card;
// }

// // RENDER PHOTOS - 3 AT A TIME
// function renderPhotos() {
//   const gallery = document.getElementById("photoGallery");
//   gallery.innerHTML = "";

//   if (!photos.length) {
//     showEmpty(
//       gallery,
//       "No photos uploaded yet",
//       "Your captured photos will appear here."
//     );
//     return;
//   }

//   photos.slice(0, photoLimit).forEach(photo => {
//     gallery.appendChild(createPhotoCard(photo));
//   });

//   addShowMoreButton(
//     gallery,
//     photos.length,
//     photoLimit,
//     () => {
//       photoLimit += PAGE_SIZE;
//       renderPhotos();
//     }
//   );
// }

// // RENDER VIDEOS - 3 AT A TIME
// function renderVideos() {
//   const gallery = document.getElementById("videoGallery");
//   gallery.innerHTML = "";

//   if (!videos.length) {
//     showEmpty(
//       gallery,
//       "No videos uploaded yet",
//       "Your recorded videos will appear here.",
//       "▷"
//     );
//     return;
//   }

//   videos.slice(0, videoLimit).forEach(video => {
//     gallery.appendChild(createVideoCard(video));
//   });

//   addShowMoreButton(
//     gallery,
//     videos.length,
//     videoLimit,
//     () => {
//       videoLimit += PAGE_SIZE;
//       renderVideos();
//     }
//   );
// }

// // LOAD MEDIA FROM SUPABASE
// async function loadCloudMedia() {
//   const photoGallery = document.getElementById("photoGallery");
//   const videoGallery = document.getElementById("videoGallery");

//   showLoading(photoGallery, "Loading captured photos...");
//   showLoading(videoGallery, "Loading recorded videos...");

//   try {
//     const response = await fetch("/api/media");

//     if (!response.ok) {
//       throw new Error("Could not load saved media");
//     }

//     const media = await response.json();

//     if (!Array.isArray(media)) {
//       throw new Error("Invalid media response");
//     }

//     const newUploads = media.filter(
//   item => !mediaFirstLoad && !knownMediaIds.has(item.id)
// );

// media.forEach(item => knownMediaIds.add(item.id));

// newUploads.forEach(item => {
//   const toast = document.createElement("div");

//   toast.textContent =
//     item.file_type === "photo"
//       ? "New photo uploaded!"
//       : "New video uploaded!";

//   toast.style.cssText = // new7th 
//     position: fixed;
//     top: 20px;
//     right: 20px;
//     background: #222;
//     color: white;
//     padding: 14px 20px;
//     border-radius: 8px;
//     z-index: 99999;
//   `;

//   document.body.appendChild(toast);
//   setTimeout(() => toast.remove(), 4000);
// });

// mediaFirstLoad = false;

//     photos.length = 0;
//     videos.length = 0;

//     media.forEach(item => {
//       const mediaItem = {
//         id: item.id,
//         name: item.file_name,
//         url: item.url,
//         timestamp: new Date(item.captured_at)
//       };

//       if (item.file_type === "photo") {
//         photos.push(mediaItem);
//       } else if (item.file_type === "video") {
//         videos.push(mediaItem);
//       }
//     });

//     renderPhotos();
//     renderVideos();
//     updateDashboard();

//   } catch (error) {
//     console.error("Media loading error:", error);

//     showEmpty(
//       photoGallery,
//       "Unable to load photos",
//       "Please refresh the page and try again."
//     );

//     showEmpty(
//       videoGallery,
//       "Unable to load videos",
//       "Please refresh the page and try again.",
//       "▷"
//     );
//   }
// }
  
// // LOCAL VIDEO PREVIEW
// if (videoInput) {
//   videoInput.addEventListener("change", event => {
//     Array.from(event.target.files).forEach(file => {
//       videos.push({
//         id: null,
//         name: file.name,
//         url: URL.createObjectURL(file),
//         timestamp: new Date()
//       });
//     });

//     renderVideos();
//     updateDashboard();
//     event.target.value = "";
//   });
// }

// // SOS CARD
// function createSOSCard(alert) {
//   const card = document.createElement("article");
//   card.className = "sos-card";

//   const heading = document.createElement("div");
//   heading.className = "sos-card-heading";

//   const icon = document.createElement("div");
//   icon.className = "sos-card-icon";
//   icon.textContent = "⚠";

//   const title = document.createElement("h3");
//   title.textContent = "SOS Emergency";

//   heading.append(icon, title);

//   const worker = document.createElement("p");
//   worker.textContent = `Worker: ${alert.worker_id ?? "Unknown"}`;

//   const message = document.createElement("p");
//   message.textContent = `Message: ${alert.message ?? "Emergency alert received"}`;

//   const time = document.createElement("p");
//   time.className = "sos-time";

//   const date = new Date(alert.created_at);
//   time.textContent = `Received: ${
//     Number.isNaN(date.getTime()) ? "Unknown time" : date.toLocaleString()
//   }`;

//   card.append(heading, worker, message, time);

//   return card;
// }

// // RENDER SOS ALERTS - 3 AT A TIME
// function renderSOSAlerts() {
//   const container = document.getElementById("sosAlerts");
//   container.innerHTML = "";

//   if (!sosAlertsData.length) {
//     showEmpty(
//       container,
//       "No emergency alerts",
//       "Emergency notifications will appear here when connected.",
//       "⚠"
//     );
//     return;
//   }

//   sosAlertsData.slice(0, sosLimit).forEach(alert => {
//     container.appendChild(createSOSCard(alert));
//   });

//   addShowMoreButton(
//     container,
//     sosAlertsData.length,
//     sosLimit,
//     () => {
//       sosLimit += PAGE_SIZE;
//       renderSOSAlerts();
//     }
//   );
// }

// // LOAD SOS ALERTS
// async function loadSOSAlerts() {
//   const container = document.getElementById("sosAlerts");

//   if (sosFirstLoad) {
//     showLoading(container, "Loading emergency alerts...");
//   }

//   try {
//     const response = await fetch("/api/sos");

//     if (!response.ok) {
//       throw new Error("Could not load SOS alerts");
//     }

//     const alerts = await response.json();

//     if (!Array.isArray(alerts)) {
//       throw new Error("Invalid SOS response");
//     }

//     sosAlertsData = alerts;
//     const latestSOS = alerts[0];// new4th adedd upto rendersos

// if (
//   !sosFirstLoad &&
//   latestSOS &&
//   latestSOS.id !== lastSOSId
// ) {
//   showSOSNotification(latestSOS);
//   playSOSSiren();
// }

// if (latestSOS) {
//   lastSOSId = latestSOS.id;
// }
//     renderSOSAlerts();
//     sosFirstLoad = false;

//   } catch (error) {
//     console.error("SOS loading error:", error);

//     if (sosFirstLoad) {
//       showEmpty(
//         container,
//         "Unable to load alerts",
//         "Please refresh the page and try again.",
//         "⚠"
//       );
//     }
//   }
// }

// // INITIAL LOAD
// showLoading(document.getElementById("photoGallery"), "Loading photos...");
// showLoading(document.getElementById("videoGallery"), "Loading videos...");
// showLoading(document.getElementById("sosAlerts"), "Loading SOS alerts...");

// updateDashboard();

// loadCloudMedia();
// setInterval(loadCloudMedia, 10000); // new5th
// loadSOSAlerts();

// // AUTO REFRESH SOS EVERY 10 SECONDS
// setInterval(loadSOSAlerts, 1000);//new2nd 10000-1000





const photos = [];
const videos = [];

const PAGE_SIZE = 3;

let photoLimit = PAGE_SIZE;
let videoLimit = PAGE_SIZE;
let sosLimit = PAGE_SIZE;

let sosAlertsData = [];
let lastSOSId = null;
let sosFirstLoad = true;
let knownMediaIds = new Set();
let mediaFirstLoad = true;

// Audio is unlocked after the user interacts with the page.
let sosAudioContext = null;
let sosAudioUnlocked = false;

document.addEventListener("pointerdown", async () => {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!sosAudioContext || sosAudioContext.state === "closed") {
      sosAudioContext = new AudioContextClass();
    }

    await sosAudioContext.resume();
    sosAudioUnlocked = sosAudioContext.state === "running";
  } catch (error) {
    console.error("Could not unlock SOS audio:", error);
  }
}, { once: true });

const videoInput = document.getElementById("videoInput");

// LOADING UI
function showLoading(container, message = "Loading...") {
  if (!container) return;

  container.innerHTML = `
    <div class="loading-state">
      <span class="loading-spinner"></span>
      <span>${message}</span>
    </div>
  `;
}

// EMPTY STATE
function showEmpty(container, title, message, icon = "▧") {
  if (!container) return;

  container.innerHTML = `
    <div class="empty-state">
      <div class="empty-icon">${icon}</div>
      <h3>${title}</h3>
      <p>${message}</p>
    </div>
  `;
}

// DASHBOARD STATISTICS
function updateDashboard() {
  const photoCount = document.getElementById("photoCount");
  const videoCount = document.getElementById("videoCount");
  const latestCapture = document.getElementById("latestCapture");

  if (photoCount) photoCount.textContent = photos.length;
  if (videoCount) videoCount.textContent = videos.length;

  const allMedia = [...photos, ...videos];

  if (latestCapture) {
    latestCapture.textContent = allMedia.length
      ? new Date(
          Math.max(...allMedia.map(item => item.timestamp.getTime()))
        ).toLocaleString()
      : "--";
  }
}

// DELETE MEDIA
async function deleteMedia(id, name, button) {
  if (!confirm(`Are you sure you want to delete ${name}?`)) return;

  button.disabled = true;

  try {
    const response = await fetch(
      `/api/media?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Could not delete media");
    }

    await loadCloudMedia();
    alert("Media deleted successfully!");
  } catch (error) {
    console.error("Delete error:", error);
    alert(error.message);
    button.disabled = false;
  }
}

// DELETE ICON BUTTON
function addDeleteButton(info, item) {
  if (!item.id) return;

  const button = document.createElement("button");
  button.className = "delete-button";
  button.type = "button";
  button.textContent = "🗑";
  button.title = "Delete media";
  button.setAttribute("aria-label", "Delete media");

  button.addEventListener("click", () => {
    deleteMedia(item.id, item.name, button);
  });

  info.appendChild(button);
}

// SHOW MORE BUTTON
function addShowMoreButton(container, total, visible, onClick) {
  if (!container || visible >= total) return;

  const wrap = document.createElement("div");
  wrap.className = "show-more-wrap";

  const button = document.createElement("button");
  button.className = "show-more-button";
  button.type = "button";
  button.textContent = `Show more (${total - visible} remaining)`;
  button.addEventListener("click", onClick);

  wrap.appendChild(button);
  container.appendChild(wrap);
}

// PHOTO CARD
function createPhotoCard(photo) {
  const card = document.createElement("article");
  card.className = "media-card";

  const image = document.createElement("img");
  image.src = photo.url;
  image.alt = photo.name;
  image.loading = "lazy";

  const info = document.createElement("div");
  info.className = "media-info";

  const name = document.createElement("h3");
  name.textContent = photo.name;

  const time = document.createElement("p");
  time.textContent = photo.timestamp.toLocaleString();

  info.append(name, time);
  addDeleteButton(info, photo);
  card.append(image, info);

  return card;
}

// VIDEO CARD
function createVideoCard(video) {
  const card = document.createElement("article");
  card.className = "media-card";

  const player = document.createElement("video");
  player.src = video.url;
  player.controls = true;
  player.preload = "metadata";
  player.playsInline = true;

  const info = document.createElement("div");
  info.className = "media-info";

  const name = document.createElement("h3");
  name.textContent = video.name;

  const time = document.createElement("p");
  time.textContent = video.timestamp.toLocaleString();

  info.append(name, time);
  addDeleteButton(info, video);
  card.append(player, info);

  return card;
}

// RENDER PHOTOS
function renderPhotos() {
  const gallery = document.getElementById("photoGallery");
  if (!gallery) return;

  gallery.innerHTML = "";

  if (!photos.length) {
    showEmpty(
      gallery,
      "No photos uploaded yet",
      "Your captured photos will appear here."
    );
    return;
  }

  photos.slice(0, photoLimit).forEach(photo => {
    gallery.appendChild(createPhotoCard(photo));
  });

  addShowMoreButton(gallery, photos.length, photoLimit, () => {
    photoLimit += PAGE_SIZE;
    renderPhotos();
  });
}

// RENDER VIDEOS
function renderVideos() {
  const gallery = document.getElementById("videoGallery");
  if (!gallery) return;

  gallery.innerHTML = "";

  if (!videos.length) {
    showEmpty(
      gallery,
      "No videos uploaded yet",
      "Your recorded videos will appear here.",
      "▷"
    );
    return;
  }

  videos.slice(0, videoLimit).forEach(video => {
    gallery.appendChild(createVideoCard(video));
  });

  addShowMoreButton(gallery, videos.length, videoLimit, () => {
    videoLimit += PAGE_SIZE;
    renderVideos();
  });
}

// MEDIA UPLOAD NOTIFICATION

function showMediaNotification(item) {
  showPremiumNotification({
    type: item.file_type === "photo" ? "photo" : "video",
    title: item.file_type === "photo"
      ? "NEW PHOTO UPLOADED"
      : "NEW VIDEO UPLOADED",
    message: item.file_name || "New media is ready to view.",
    duration: 4000
  });
}

function showSOSNotification(alert) {
  showPremiumNotification({
    type: "sos",
    title: "SOS EMERGENCY",
    message: `Worker: ${alert.worker_id ?? "Unknown"} — ${alert.message ?? "Emergency alert received"}`,
    duration: 5000
  });
}

function showPremiumNotification({ type, title, message, duration }) {
  const icons = {
    sos: "🚨",
    photo: "📷",
    video: "🎥"
  };

  const toast = document.createElement("div");
  toast.className = `premium-toast premium-toast-${type}`;

  const icon = document.createElement("div");
  icon.className = "premium-toast-icon";
  icon.textContent = icons[type];

  const content = document.createElement("div");
  content.className = "premium-toast-content";

  const heading = document.createElement("div");
  heading.className = "premium-toast-title";
  heading.textContent = title;

  const description = document.createElement("div");
  description.className = "premium-toast-message";
  description.textContent = message;

  const close = document.createElement("button");
  close.className = "premium-toast-close";
  close.type = "button";
  close.textContent = "×";
  close.setAttribute("aria-label", "Close notification");
  close.onclick = () => toast.remove();

  const progress = document.createElement("div");
  progress.className = "premium-toast-progress";

  const bar = document.createElement("div");
  bar.className = "premium-toast-progress-bar";
  bar.style.animationDuration = `${duration}ms`;

  progress.appendChild(bar);
  content.append(heading, description);
  toast.append(icon, content, close, progress);

  let holder = document.getElementById("premiumToastHolder");

  if (!holder) {
    holder = document.createElement("div");
    holder.id = "premiumToastHolder";
    holder.className = "premium-toast-holder";
    document.body.appendChild(holder);
  }

  holder.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("premium-toast-hide");
    setTimeout(() => toast.remove(), 300);
  }, duration);
}


// LOAD MEDIA FROM SUPABASE
async function loadCloudMedia() {
  const photoGallery = document.getElementById("photoGallery");
  const videoGallery = document.getElementById("videoGallery");

  if (mediaFirstLoad) {
    showLoading(photoGallery, "Loading captured photos...");
    showLoading(videoGallery, "Loading recorded videos...");
  }

  try {
    const response = await fetch("/api/media", { cache: "no-store" });

    if (!response.ok) {
      throw new Error("Could not load saved media");
    }

    const media = await response.json();

    if (!Array.isArray(media)) {
      throw new Error("Invalid media response");
    }

    // Detect new uploads after initial load.
    const newUploads = media.filter(item =>
      item.id && !mediaFirstLoad && !knownMediaIds.has(item.id)
    );

    media.forEach(item => {
      if (item.id) knownMediaIds.add(item.id);
    });

    newUploads.forEach(showMediaNotification);
    mediaFirstLoad = false;

    photos.length = 0;
    videos.length = 0;

    media.forEach(item => {
      const mediaItem = {
        id: item.id,
        name: item.file_name,
        url: item.url,
        timestamp: new Date(item.captured_at)
      };

      if (item.file_type === "photo") {
        photos.push(mediaItem);
      } else if (item.file_type === "video") {
        videos.push(mediaItem);
      }
    });

    renderPhotos();
    renderVideos();
    updateDashboard();

  } catch (error) {
    console.error("Media loading error:", error);

    if (mediaFirstLoad) {
      showEmpty(
        photoGallery,
        "Unable to load photos",
        "Please refresh the page and try again."
      );

      showEmpty(
        videoGallery,
        "Unable to load videos",
        "Please refresh the page and try again.",
        "▷"
      );
    }
  }
}

// LOCAL VIDEO PREVIEW
if (videoInput) {
  videoInput.addEventListener("change", event => {
    Array.from(event.target.files).forEach(file => {
      videos.push({
        id: null,
        name: file.name,
        url: URL.createObjectURL(file),
        timestamp: new Date()
      });
    });

    renderVideos();
    updateDashboard();
    event.target.value = "";
  });
}

// SOS CARD
function createSOSCard(alert) {
  const card = document.createElement("article");
  card.className = "sos-card";

  const heading = document.createElement("div");
  heading.className = "sos-card-heading";

  const icon = document.createElement("div");
  icon.className = "sos-card-icon";
  icon.textContent = "⚠";

  const title = document.createElement("h3");
  title.textContent = "SOS Emergency";

  heading.append(icon, title);

  const worker = document.createElement("p");
  worker.textContent = `Worker: ${alert.worker_id ?? "Unknown"}`;

  const message = document.createElement("p");
  message.textContent = `Message: ${alert.message ?? "Emergency alert received"}`;

  const time = document.createElement("p");
  time.className = "sos-time";

  const date = new Date(alert.created_at);
  time.textContent = `Received: ${
    Number.isNaN(date.getTime()) ? "Unknown time" : date.toLocaleString()
  }`;

  card.append(heading, worker, message, time);
  return card;
}

// RENDER SOS ALERTS
function renderSOSAlerts() {
  const container = document.getElementById("sosAlerts");
  if (!container) return;

  container.innerHTML = "";

  if (!sosAlertsData.length) {
    showEmpty(
      container,
      "No emergency alerts",
      "Emergency notifications will appear here when connected.",
      "⚠"
    );
    return;
  }

  sosAlertsData.slice(0, sosLimit).forEach(alert => {
    container.appendChild(createSOSCard(alert));
  });

  addShowMoreButton(container, sosAlertsData.length, sosLimit, () => {
    sosLimit += PAGE_SIZE;
    renderSOSAlerts();
  });
}

// SHOW TEMPORARY SOS WEBSITE NOTIFICATION

function showSOSNotification(alert) {
  showPremiumNotification({
    type: "sos",
    title: "SOS EMERGENCY",
    message: `Worker: ${alert.worker_id ?? "Unknown"} | ${alert.message ?? "Emergency alert received"}`,
    duration: 5000
  });
}

// PLAY SOS SIREN FOR 5 SECONDS
async function playSOSSiren() {
  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    if (!sosAudioContext || sosAudioContext.state === "closed") {
      sosAudioContext = new AudioContextClass();
    }

    await sosAudioContext.resume();
    sosAudioUnlocked = sosAudioContext.state === "running";

    if (!sosAudioUnlocked) {
      console.warn("SOS siren needs a user interaction first.");
      return;
    }

    const oscillator = sosAudioContext.createOscillator();
    const lfo = sosAudioContext.createOscillator();
    const modulation = sosAudioContext.createGain();
    const volume = sosAudioContext.createGain();

    oscillator.type = "sawtooth";
    oscillator.frequency.value = 850;

    lfo.frequency.value = 2;
    modulation.gain.value = 250;
    volume.gain.value = 0.12;

    lfo.connect(modulation);
    modulation.connect(oscillator.frequency);
    oscillator.connect(volume);
    volume.connect(sosAudioContext.destination);

    oscillator.start();
    lfo.start();

    setTimeout(() => {
      try {
        oscillator.stop();
        lfo.stop();
      } catch (error) {
        console.error("Could not stop SOS siren:", error);
      }
    }, 5000);

  } catch (error) {
    console.error("Siren error:", error);
  }
}

// LOAD SOS ALERTS
async function loadSOSAlerts() {
  const container = document.getElementById("sosAlerts");

  if (sosFirstLoad) {
    showLoading(container, "Loading emergency alerts...");
  }

  try {
    const response = await fetch("/api/sos", { cache: "no-store" });

    if (!response.ok) {
      throw new Error("Could not load SOS alerts");
    }

    const alerts = await response.json();

    if (!Array.isArray(alerts)) {
      throw new Error("Invalid SOS response");
    }

    sosAlertsData = alerts;
    const latestSOS = alerts[0];

    // Don't sound for old alerts on initial page load.
    if (
      !sosFirstLoad &&
      latestSOS &&
      latestSOS.id !== lastSOSId
    ) {
      showSOSNotification(latestSOS);
      playSOSSiren();
    }

    if (latestSOS) {
      lastSOSId = latestSOS.id;
    }

    renderSOSAlerts();
    sosFirstLoad = false;

  } catch (error) {
    console.error("SOS loading error:", error);

    if (sosFirstLoad) {
      showEmpty(
        container,
        "Unable to load alerts",
        "Please refresh the page and try again.",
        "⚠"
      );
    }
  }
}

// INITIAL LOAD
showLoading(
  document.getElementById("photoGallery"),
  "Loading photos..."
);

showLoading(
  document.getElementById("videoGallery"),
  "Loading videos..."
);

showLoading(
  document.getElementById("sosAlerts"),
  "Loading SOS alerts..."
);

updateDashboard();

loadCloudMedia();
loadSOSAlerts();

// AUTOMATIC MEDIA REFRESH: every 10 seconds.
setInterval(loadCloudMedia, 10000);

// SOS CHECK: every 1 second.
setInterval(loadSOSAlerts, 10000);
document.getElementById("testSosBtn")?.addEventListener("click", async () => {
  showSOSNotification({ worker_id: "TEST WORKER" });
  await playSOSSiren();
});

// HARDCODED LOGIN CREDENTIALS
const LOGIN_USERNAME = "smart helmet";
const LOGIN_PASSWORD = "helmet@123";

// CHECK EXISTING LOGIN SESSION
if (sessionStorage.getItem("helmetLoggedIn") === "true") {
  document.body.classList.remove("login-locked");
}

// LOGIN FORM
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username =
      document.getElementById("loginUsername").value.trim();

    const password =
      document.getElementById("loginPassword").value;

    const error = document.getElementById("loginError");

    if (
      username === LOGIN_USERNAME &&
      password === LOGIN_PASSWORD
    ) {
      sessionStorage.setItem("helmetLoggedIn", "true");
      error.textContent = "";
      document.body.classList.remove("login-locked");
    } else {
      error.textContent = "Incorrect username or password.";
    }
  });
}

// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", function() {
    sessionStorage.removeItem("helmetLoggedIn");
    document.body.classList.add("login-locked");

    document.getElementById("loginForm")?.reset();
    document.getElementById("loginError").textContent = "";
  });
}
