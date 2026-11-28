// 1. Kho dữ liệu kênh chuẩn Embed (Video ID / Playlist ID thật, không dùng listType=search gây lỗi 153)
const MEDIA_CATALOG = [
  // --- NHÓM 1: BẢN ĐỒ & TIỆN ÍCH LÁI XE ---
  {
    title: "📍 Google Maps (Vị trí GPS hiện tại)",
    category: "Bản đồ & Tiện ích",
    url: "GPS_GOOGLE_MAPS"
  },
  {
    title: "🚦 Google Maps (Xem mật độ giao thông)",
    category: "Bản đồ & Tiện ích",
    url: "https://maps.google.com/maps?q=21.0285,105.8542&hl=vi&z=14&layer=t&output=embed"
  },
  {
    title: "⛈️ Radar Thời Tiết & Mưa Bão (Windy)",
    category: "Bản đồ & Tiện ích",
    url: "https://embed.windy.com/embed2.html?lat=21.028&lon=105.854&detailLat=21.028&detailLon=105.854&width=650&height=450&zoom=6&level=surface&overlay=rain&product=ecmwf"
  },
  {
    title: "🗺️ Bản Đồ Đường Bộ (OpenStreetMap)",
    category: "Bản đồ & Tiện ích",
    url: "https://www.openstreetmap.org/export/embed.html?bbox=105.75%2C20.95%2C105.95%2C21.10&layer=mapnik"
  },
  {
    title: "🕒 Đồng Hồ Kỹ Thuật Số Toàn Màn Hình",
    category: "Bản đồ & Tiện ích",
    url: "https://vclock.com/embed/time/"
  },

  // --- NHÓM 2: ÂM NHẠC TRỰC TUYẾN 24/7 & PLAYLIST ---
  {
    title: "☕ Nhạc Lofi Chill Thư Giãn 24/7",
    category: "Âm nhạc & Playlist",
    url: "https://www.youtube-nocookie.com/embed/jfKfPfyJRdk?rel=0&playsinline=1"
  },
  {
    title: "🎹 Nhạc Jazz Quán Cà Phê 24/7",
    category: "Âm nhạc & Playlist",
    url: "https://www.youtube-nocookie.com/embed/Dx5qFachd3A?rel=0&playsinline=1"
  },
  {
    title: "🔥 Top Nhạc Việt Thịnh Hành (Playlist)",
    category: "Âm nhạc & Playlist",
    url: "https://www.youtube-nocookie.com/embed/videoseries?list=PL4fGSI1pDJn5kI81J1fYWK5eZRl1zJ5kM&rel=0&playsinline=1"
  },
  {
    title: "🎧 Nhạc Chill Lái Xe Ban Đêm 24/7",
    category: "Âm nhạc & Playlist",
    url: "https://www.youtube-nocookie.com/embed/rUxyKA_-grg?rel=0&playsinline=1"
  },
  {
    title: "🎸 Nhạc Acoustic & Guitar Không Lời",
    category: "Âm nhạc & Playlist",
    url: "https://www.youtube-nocookie.com/embed/5qap5aO4i9A?rel=0&playsinline=1"
  },

  // --- NHÓM 3: TIN TỨC & TRUYỀN HÌNH ---
  {
    title: "📺 Tin Tức Quốc Tế Trực Tiếp (DW News)",
    category: "Tin tức & Giải trí",
    url: "https://www.youtube-nocookie.com/embed/GE_SfNVNyqk?rel=0&playsinline=1"
  },
  {
    title: "🌍 Khoa Học & Vũ Trụ Trực Tiếp (NASA)",
    category: "Tin tức & Giải trí",
    url: "https://www.youtube-nocookie.com/embed/21X5lGlDOfg?rel=0&playsinline=1"
  },
  {
    title: "🧸 Nhạc Thiếu Nhi Vui Nhộn (Playlist)",
    category: "Tin tức & Giải trí",
    url: "https://www.youtube-nocookie.com/embed/videoseries?list=PL8B86A30A6C4F4C86&rel=0&playsinline=1"
  }
];

const SVG_ICONS = {
  sun: `<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>`,
  moon: `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`,
  expand: `<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>`,
  compress: `<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>`
};

let currentLayout = 2;
let currentTheme = "dark-theme";
let activeTargetSlot = 0;
let selectedCategory = "Tất cả";
let zoomedSlotIndex = null;
let colWeights = [1, 1, 1];
let youtubeApiKey = localStorage.getItem("carhub_yt_api_key") || "";

// 2. Thay đổi số khung hiển thị (1, 2 hoặc 3)
function setLayout(cols) {
  exitZoomMode();
  currentLayout = cols;
  const workspace = document.getElementById("workspace");
  workspace.className = `grid-${cols}`;

  document.querySelectorAll(".sidebar .nav-btn[data-layout]").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.layout) === cols);
  });

  resetGridWeights(cols);
  syncRatioButtonsUI();
}

// 3. Chuyển đổi chế độ Sáng / Tối
function updateThemeButtonUI(theme) {
  const iconEl = document.getElementById("theme-icon");
  const labelEl = document.getElementById("theme-label");
  if (!iconEl || !labelEl) return;

  const isDark = theme === "dark-theme";
  iconEl.innerHTML = isDark ? SVG_ICONS.sun : SVG_ICONS.moon;
  labelEl.textContent = isDark ? "Chế độ Sáng" : "Chế độ Tối";
}

function toggleTheme() {
  const isDark = document.body.classList.contains("dark-theme");
  currentTheme = isDark ? "light-theme" : "dark-theme";
  document.body.className = currentTheme;
  updateThemeButtonUI(currentTheme);
}

// 4. Mở / Đóng cửa sổ chọn kênh
function openMediaModal(slotIndex) {
  selectTargetSlot(slotIndex);
  renderCategories();
  renderMediaList();
  syncApiKeyButtonUI();
  document.getElementById("media-modal").classList.remove("hidden");
}

function closeMediaModal() {
  if (isListening && recognition) {
    recognition.stop();
  }
  document.getElementById("media-modal").classList.add("hidden");
}

function selectTargetSlot(index) {
  activeTargetSlot = index;
  document.getElementById("target-slot-label").textContent = `Khung ${index + 1}`;
  document.querySelectorAll(".slot-pick").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.pick) === index);
  });
}

// 5. Render danh mục và danh sách kênh
function renderCategories() {
  const categories = ["Tất cả", ...new Set(MEDIA_CATALOG.map(item => item.category))];
  const container = document.getElementById("category-tabs");
  container.innerHTML = categories.map(cat => `
    <button class="cat-btn ${cat === selectedCategory ? "active" : ""}" 
            onclick="filterCategory('${cat}')">${cat}</button>
  `).join("");
}

function filterCategory(cat) {
  selectedCategory = cat;
  renderCategories();
  renderMediaList();
}

function renderMediaList() {
  const grid = document.getElementById("media-grid");
  const filtered = selectedCategory === "Tất cả"
    ? MEDIA_CATALOG
    : MEDIA_CATALOG.filter(item => item.category === selectedCategory);

  grid.innerHTML = filtered.map(item => `
    <div class="media-item" onclick="applyMediaToSlot(${MEDIA_CATALOG.indexOf(item)})">
      <div class="media-item-title">${item.title}</div>
      <div class="media-item-cat">${item.category}</div>
    </div>
  `).join("");
}

function applyMediaToSlot(catalogIndex) {
  const item = MEDIA_CATALOG[catalogIndex];
  closeMediaModal();

  if (item.url === "GPS_GOOGLE_MAPS") {
    locateUserOnGoogleMaps(activeTargetSlot);
    return;
  }

  setSlotContent(activeTargetSlot, item.title, item.url);
  showToast(`Đã mở "${item.title}" ở Khung ${activeTargetSlot + 1}`);
}

// Chuẩn hóa URL nhúng sang youtube-nocookie và loại bỏ tham số gây lỗi 153 trên Vercel
function normalizeEmbedUrl(rawUrl) {
  let finalUrl = rawUrl.trim();

  // Chuyển đổi link YouTube thông thường (watch?v=, youtu.be/, live/, shorts/, playlist?list=)
  const playlistMatch = finalUrl.match(/[?&]list=([a-zA-Z0-9_-]+)/);
  const videoMatch = finalUrl.match(/(?:youtube\.com\/(?:watch\?v=|live\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);

  if (videoMatch && videoMatch[1]) {
    finalUrl = `https://www.youtube-nocookie.com/embed/${videoMatch[1]}?rel=0&playsinline=1`;
  } else if (playlistMatch && playlistMatch[1]) {
    finalUrl = `https://www.youtube-nocookie.com/embed/videoseries?list=${playlistMatch[1]}&rel=0&playsinline=1`;
  } else if (finalUrl.includes("youtube.com/embed")) {
    finalUrl = finalUrl.replace("www.youtube.com/embed", "www.youtube-nocookie.com/embed");
    finalUrl = finalUrl.replace(/([?&])origin=[^&]+(&|$)/, "$1").replace(/[?&]$/, "");
  }

  return finalUrl;
}

function setSlotContent(slotIndex, title, url) {
  document.getElementById(`title-${slotIndex}`).textContent = title;
  document.getElementById(`frame-${slotIndex}`).src = normalizeEmbedUrl(url);
}

// 6. Tự nhập link YouTube hoặc trang web bất kỳ
function promptCustomUrl(slotIndex) {
  const rawUrl = prompt("Dán đường link YouTube (video hoặc playlist) hoặc trang web muốn nhúng:");
  if (!rawUrl) return;

  setSlotContent(slotIndex, "Liên kết tùy chỉnh", rawUrl);
  showToast(`Đã cập nhật nội dung cho Khung ${slotIndex + 1}`);
}

// 7. Kéo thả hoán đổi vị trí hỗ trợ cả Chuột & Cảm ứng
let draggedSlot = null;
let targetSlot = null;

function initDragAndDrop() {
  const slots = document.querySelectorAll(".slot");

  slots.forEach(slot => {
    const handle = slot.querySelector(".drag-handle");

    slot.addEventListener("dragstart", () => startDragging(slot));
    slot.addEventListener("dragend", () => stopDragging());
    slot.addEventListener("dragover", (e) => {
      e.preventDefault();
      if (slot !== draggedSlot) slot.classList.add("drag-over");
    });
    slot.addEventListener("dragleave", () => slot.classList.remove("drag-over"));
    slot.addEventListener("drop", (e) => {
      e.preventDefault();
      slot.classList.remove("drag-over");
      if (draggedSlot && draggedSlot !== slot) {
        swapSlots(draggedSlot, slot);
      }
    });

    handle.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      startDragging(slot);
    }, { passive: true });

    handle.addEventListener("touchmove", (e) => {
      if (!draggedSlot) return;
      e.preventDefault();

      const touch = e.touches[0];
      const elementUnderFinger = document.elementFromPoint(touch.clientX, touch.clientY);
      const hoveredSlot = elementUnderFinger ? elementUnderFinger.closest(".slot") : null;

      slots.forEach(s => s.classList.remove("drag-over"));

      if (hoveredSlot && hoveredSlot !== draggedSlot) {
        targetSlot = hoveredSlot;
        targetSlot.classList.add("drag-over");
      } else {
        targetSlot = null;
      }
    }, { passive: false });

    handle.addEventListener("touchend", () => {
      if (draggedSlot && targetSlot && draggedSlot !== targetSlot) {
        swapSlots(draggedSlot, targetSlot);
      }
      stopDragging();
    });

    handle.addEventListener("touchcancel", () => stopDragging());
  });
}

function startDragging(slot) {
  draggedSlot = slot;
  slot.classList.add("dragging");
  document.querySelectorAll("iframe").forEach(f => f.style.pointerEvents = "none");
}

function stopDragging() {
  document.querySelectorAll(".slot").forEach(s => {
    s.classList.remove("dragging", "drag-over");
  });
  document.querySelectorAll("iframe").forEach(f => f.style.pointerEvents = "auto");
  draggedSlot = null;
  targetSlot = null;
}

function swapSlots(slotA, slotB) {
  const idxA = slotA.dataset.index;
  const idxB = slotB.dataset.index;

  const titleA = document.getElementById(`title-${idxA}`);
  const titleB = document.getElementById(`title-${idxB}`);
  const frameA = document.getElementById(`frame-${idxA}`);
  const frameB = document.getElementById(`frame-${idxB}`);

  const tempTitle = titleA.textContent;
  const tempSrc = frameA.src;

  titleA.textContent = titleB.textContent;
  frameA.src = frameB.src;

  titleB.textContent = tempTitle;
  frameB.src = tempSrc;

  showToast("Đã đổi vị trí 2 khung!");
}

// 8. Lưu toàn bộ cấu hình lên thanh địa chỉ URL
function saveConfigToUrl() {
  const params = new URLSearchParams();
  params.set("layout", currentLayout);
  params.set("theme", currentTheme);
  params.set("w", colWeights.join(","));
  if (youtubeApiKey) {
    params.set("ytkey", youtubeApiKey);
  }

  for (let i = 0; i < 3; i++) {
    params.set(`t${i}`, document.getElementById(`title-${i}`).textContent);
    params.set(`u${i}`, document.getElementById(`frame-${i}`).src);
  }

  const newUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState({}, "", newUrl);
  showToast("Đã lưu cấu hình vào URL! Hãy lưu Dấu trang (Bookmark) trên trình duyệt xe.");
}

// 9. Khôi phục cấu hình từ URL khi vừa mở trang
function loadConfigFromUrl() {
  const params = new URLSearchParams(window.location.search);

  if (params.has("ytkey")) {
    youtubeApiKey = params.get("ytkey").trim();
    localStorage.setItem("carhub_yt_api_key", youtubeApiKey);
  }

  if (params.has("layout")) {
    setLayout(Number(params.get("layout")));
  }

  if (params.has("theme")) {
    currentTheme = params.get("theme");
    document.body.className = currentTheme;
    updateThemeButtonUI(currentTheme);
  }

  if (params.has("w")) {
    const parsed = params.get("w").split(",").map(Number);
    if (parsed.length === 3 && parsed.every(n => !isNaN(n) && n > 0)) {
      colWeights = parsed;
      applyGridWeights();
    }
  }

  syncRatioButtonsUI();

  for (let i = 0; i < 3; i++) {
    if (params.has(`t${i}`) && params.has(`u${i}`)) {
      setSlotContent(i, params.get(`t${i}`), params.get(`u${i}`));
    }
  }
}

// 10. Cài đặt YouTube Data API Key & Tìm kiếm video bằng API (tránh lỗi 153 của listType=search)
function configureYoutubeApiKey() {
  const key = prompt(
    "Nhập YouTube Data API v3 Key (miễn phí trên Google Cloud Console) để bật tính năng tìm kiếm từ khóa trực tiếp:\n(Để trống nếu muốn xóa Key cũ)",
    youtubeApiKey
  );
  if (key === null) return;

  youtubeApiKey = key.trim();
  if (youtubeApiKey) {
    localStorage.setItem("carhub_yt_api_key", youtubeApiKey);
    showToast("✅ Đã lưu YouTube API Key! Bạn có thể tìm kiếm bài hát bằng chữ hoặc giọng nói.");
  } else {
    localStorage.removeItem("carhub_yt_api_key");
    showToast("Đã xóa YouTube API Key.");
  }
  syncApiKeyButtonUI();
}

function syncApiKeyButtonUI() {
  const btn = document.querySelector(".api-key-btn");
  if (!btn) return;
  btn.classList.toggle("configured", Boolean(youtubeApiKey));
  btn.textContent = youtubeApiKey ? "🔑 API Key: Đã bật" : "🔑 Cài API Key";
}

async function searchYoutubeToSlot() {
  const input = document.getElementById("yt-search-input");
  const query = input.value.trim();

  if (!query) {
    showToast("Vui lòng nhập từ khóa hoặc dán link YouTube!");
    input.focus();
    return;
  }

  // Nếu người dùng dán trực tiếp link YouTube vào ô tìm kiếm -> phát luôn không cần API Key
  if (query.includes("youtube.com") || query.includes("youtu.be")) {
    setSlotContent(activeTargetSlot, "Video YouTube", query);
    closeMediaModal();
    showToast(`Đã mở video ở Khung ${activeTargetSlot + 1}`);
    return;
  }

  // Nếu tìm bằng từ khóa: dùng YouTube Data API v3 để lấy Video ID thật
  if (!youtubeApiKey) {
    showToast("⚠️ Hãy bấm '🔑 Cài API Key' ở góc trên hoặc dán trực tiếp link YouTube vào ô tìm kiếm.");
    return;
  }

  showToast(`🔍 Đang tìm "${query}" trên YouTube...`);

  try {
    const apiUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=1&q=${encodeURIComponent(query)}&key=${encodeURIComponent(youtubeApiKey)}`;
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (data.error) {
      showToast(`Lỗi YouTube API: ${data.error.message}`);
      return;
    }

    if (data.items && data.items.length > 0) {
      const videoId = data.items[0].id.videoId;
      const videoTitle = data.items[0].snippet.title;
      const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;

      setSlotContent(activeTargetSlot, videoTitle, embedUrl);
      closeMediaModal();
      showToast(`Đang phát "${videoTitle}" ở Khung ${activeTargetSlot + 1}`);
    } else {
      showToast("Không tìm thấy video phù hợp cho phép nhúng.");
    }
  } catch (err) {
    showToast("Lỗi kết nối mạng khi tìm kiếm YouTube.");
  }
}

// 11. Nhận diện giọng nói tiếng Việt dùng chung cho cả YouTube và Google Maps
let recognition = null;
let isListening = false;
let activeVoiceTarget = null;

function startVoiceSearch(target = "youtube") {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    showToast("Trình duyệt trên xe chưa hỗ trợ nhận diện giọng nói!");
    return;
  }

  if (isListening && recognition) {
    const isSameTarget = activeVoiceTarget === target;
    recognition.stop();
    if (isSameTarget) return;
  }

  const isMaps = target === "maps";
  const voiceBtn = document.getElementById(isMaps ? "maps-voice-btn" : "voice-btn");
  const searchInput = document.getElementById(isMaps ? "maps-search-input" : "yt-search-input");
  const defaultPlaceholder = isMaps
    ? "Nhập hoặc bấm micro đọc điểm đến..."
    : "Nhập tên bài hát (hoặc dán link YouTube)...";

  activeVoiceTarget = target;
  recognition = new SpeechRecognition();
  recognition.lang = "vi-VN";
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    isListening = true;
    voiceBtn.classList.add("listening");
    searchInput.value = "";
    searchInput.placeholder = isMaps
      ? "Đang nghe... Hãy đọc tên địa điểm..."
      : "Đang nghe... Hãy đọc tên bài hát...";
    showToast(isMaps ? "🎙️ Đang nghe địa điểm cần đến..." : "🎙️ Đang nghe tên bài hát/kênh...");
  };

  recognition.onresult = (event) => {
    let transcript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    searchInput.value = transcript;

    if (event.results[event.results.length - 1].isFinal) {
      const cleanKeyword = transcript.trim();
      if (cleanKeyword) {
        searchInput.value = cleanKeyword;
        if (isMaps) {
          searchGoogleMapsToSlot(true);
        } else {
          searchYoutubeToSlot();
        }
      }
    }
  };

  recognition.onerror = (event) => {
    let errorMsg = "Lỗi nhận diện giọng nói.";
    if (event.error === "no-speech") errorMsg = "Không nghe thấy giọng nói, vui lòng thử lại.";
    if (event.error === "not-allowed") errorMsg = "Vui lòng cấp quyền Micro cho trình duyệt.";
    showToast(errorMsg);
  };

  recognition.onend = () => {
    isListening = false;
    activeVoiceTarget = null;
    voiceBtn.classList.remove("listening");
    searchInput.placeholder = defaultPlaceholder;
  };

  recognition.start();
}

// 12. Bật / Tắt chế độ Toàn màn hình (Fullscreen API)
function toggleFullscreen() {
  const docEl = document.documentElement;
  const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;

  if (!isFullscreen) {
    const requestFn = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
    if (requestFn) {
      requestFn.call(docEl).catch(() => {
        showToast("Trình duyệt trên xe chặn tự động toàn màn hình.");
      });
    } else {
      showToast("Trình duyệt này không hỗ trợ Fullscreen API.");
    }
  } else {
    const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
    if (exitFn) {
      exitFn.call(document);
    }
  }
}

function syncFullscreenButton() {
  const btn = document.getElementById("fullscreen-btn");
  const iconEl = document.getElementById("fullscreen-icon");
  const labelEl = document.getElementById("fullscreen-label");
  if (!btn || !iconEl || !labelEl) return;

  const isFullscreen = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  btn.classList.toggle("is-fullscreen", isFullscreen);
  iconEl.innerHTML = isFullscreen ? SVG_ICONS.compress : SVG_ICONS.expand;
  labelEl.textContent = isFullscreen ? "Thoát toàn màn" : "Toàn màn hình";
}

document.addEventListener("fullscreenchange", syncFullscreenButton);
document.addEventListener("webkitfullscreenchange", syncFullscreenButton);

// 13. Phóng to / Thu nhỏ tạm thời 1 khung bất kỳ
function toggleZoomSlot(slotIndex) {
  const workspace = document.getElementById("workspace");

  if (zoomedSlotIndex === slotIndex) {
    exitZoomMode();
    return;
  }

  exitZoomMode();
  zoomedSlotIndex = slotIndex;
  workspace.classList.add("is-zoomed");

  const targetSlot = document.getElementById(`slot-${slotIndex}`);
  const zoomBtn = document.getElementById(`zoom-btn-${slotIndex}`);

  targetSlot.classList.add("zoomed-slot");
  zoomBtn.classList.add("zoom-active");
  zoomBtn.textContent = "🗗 Thu nhỏ";
  zoomBtn.title = "Quay lại bố cục chia khung";
}

function exitZoomMode() {
  const workspace = document.getElementById("workspace");
  workspace.classList.remove("is-zoomed");

  for (let i = 0; i < 3; i++) {
    const slot = document.getElementById(`slot-${i}`);
    const btn = document.getElementById(`zoom-btn-${i}`);
    if (slot) slot.classList.remove("zoomed-slot");
    if (btn) {
      btn.classList.remove("zoom-active");
      btn.textContent = "⛶";
      btn.title = "Phóng to khung này";
    }
  }
  zoomedSlotIndex = null;
}

// 14. Cập nhật đồng hồ số & ngày tháng tiếng Việt trên Sidebar
function updateSidebarClock() {
  const timeEl = document.getElementById("clock-time");
  const dateEl = document.getElementById("clock-date");
  if (!timeEl || !dateEl) return;

  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");

  const daysOfWeek = ["CN", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
  const dayName = daysOfWeek[now.getDay()];
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");

  timeEl.textContent = `${hours}:${minutes}`;
  dateEl.textContent = `${dayName}, ${day}/${month}`;
}

// 15. Xin quyền định vị trình duyệt và mở Google Maps tại tọa độ xe
function locateUserOnGoogleMaps(targetSlot = 1) {
  const slotToUse = currentLayout === 1 ? 0 : targetSlot;

  if (!("geolocation" in navigator)) {
    showToast("Trình duyệt trên xe không hỗ trợ định vị GPS!");
    return;
  }

  showToast("📡 Đang xin quyền truy cập vị trí GPS...");

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude.toFixed(6);
      const lng = position.coords.longitude.toFixed(6);
      const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${lat},${lng}&hl=vi&z=16&output=embed`;

      setSlotContent(slotToUse, `📍 Vị trí của tôi (${lat}, ${lng})`, googleMapsEmbedUrl);
      showToast(`Đã định vị thành công tại Khung ${slotToUse + 1}!`);
    },
    (error) => {
      let msg = "Không thể lấy tọa độ GPS.";
      if (error.code === error.PERMISSION_DENIED) {
        msg = "Bạn đã từ chối quyền Vị trí. Hãy bật GPS trong cài đặt trình duyệt xe.";
      } else if (error.code === error.POSITION_UNAVAILABLE) {
        msg = "Tín hiệu GPS yếu, vui lòng thử lại ngoài trời.";
      } else if (error.code === error.TIMEOUT) {
        msg = "Quá thời gian chờ tín hiệu vệ tinh GPS.";
      }
      showToast(msg);
    },
    {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0
    }
  );
}

// 16. Tìm kiếm địa điểm hoặc vẽ lộ trình chỉ đường trên Google Maps
function searchGoogleMapsToSlot(withDirections = false) {
  const input = document.getElementById("maps-search-input");
  const destination = input.value.trim();

  if (!destination) {
    showToast("Vui lòng nhập địa chỉ hoặc tên địa điểm cần đến!");
    input.focus();
    return;
  }

  const encodedDest = encodeURIComponent(destination);

  if (!withDirections) {
    const mapUrl = `https://maps.google.com/maps?q=${encodedDest}&hl=vi&z=15&output=embed`;
    setSlotContent(activeTargetSlot, `📍 ${destination}`, mapUrl);
    closeMediaModal();
    showToast(`Đã mở "${destination}" ở Khung ${activeTargetSlot + 1}`);
    return;
  }

  if (!("geolocation" in navigator)) {
    const fallbackUrl = `https://maps.google.com/maps?daddr=${encodedDest}&hl=vi&output=embed`;
    setSlotContent(activeTargetSlot, `🧭 Đến: ${destination}`, fallbackUrl);
    closeMediaModal();
    return;
  }

  showToast("📡 Đang lấy tọa độ GPS để tính lộ trình...");
  closeMediaModal();

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude.toFixed(6);
      const lng = position.coords.longitude.toFixed(6);
      const routeUrl = `https://maps.google.com/maps?saddr=${lat},${lng}&daddr=${encodedDest}&hl=vi&output=embed`;

      setSlotContent(activeTargetSlot, `🧭 Chỉ đường: ${destination}`, routeUrl);
      showToast(`Đã lập lộ trình tới "${destination}" ở Khung ${activeTargetSlot + 1}`);
    },
    () => {
      const fallbackUrl = `https://maps.google.com/maps?daddr=${encodedDest}&hl=vi&output=embed`;
      setSlotContent(activeTargetSlot, `🧭 Đến: ${destination}`, fallbackUrl);
      showToast("Chưa lấy được GPS, đã mở bản đồ điểm đến.");
    },
    { enableHighAccuracy: true, timeout: 8000 }
  );
}

function quickSearchMaps(placeQuery, withDirections = false) {
  document.getElementById("maps-search-input").value = placeQuery;
  searchGoogleMapsToSlot(withDirections);
}

// 17. Kéo thanh phân cách để thay đổi kích thước (tỉ lệ) giữa các khung
let activeResizerIndex = null;

function initResizers() {
  const resizers = document.querySelectorAll(".resizer");

  resizers.forEach(resizer => {
    const idx = Number(resizer.dataset.resizer);

    resizer.addEventListener("mousedown", (e) => {
      e.preventDefault();
      startResizing(idx, resizer);
    });

    resizer.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      startResizing(idx, resizer);
    }, { passive: true });
  });

  window.addEventListener("mousemove", (e) => {
    if (activeResizerIndex === null) return;
    handleResizeMove(e.clientX, e.clientY);
  });

  window.addEventListener("touchmove", (e) => {
    if (activeResizerIndex === null || e.touches.length !== 1) return;
    e.preventDefault();
    handleResizeMove(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  window.addEventListener("mouseup", stopResizing);
  window.addEventListener("touchend", stopResizing);
  window.addEventListener("touchcancel", stopResizing);
}

function startResizing(idx, resizerEl) {
  activeResizerIndex = idx;
  resizerEl.classList.add("active");
  document.querySelectorAll("iframe").forEach(f => f.style.pointerEvents = "none");
}

function stopResizing() {
  if (activeResizerIndex === null) return;
  document.querySelectorAll(".resizer").forEach(r => r.classList.remove("active"));
  document.querySelectorAll("iframe").forEach(f => f.style.pointerEvents = "auto");
  activeResizerIndex = null;
  syncRatioButtonsUI();
}

function handleResizeMove(clientX, clientY) {
  const workspace = document.getElementById("workspace");
  const rect = workspace.getBoundingClientRect();
  const isPortrait = window.matchMedia("(orientation: portrait)").matches;

  if (isPortrait && currentLayout === 2) {
    const relY = clientY - rect.top;
    const minPx = 120;
    const clampedY = Math.max(minPx, Math.min(rect.height - minPx, relY));
    const ratio0 = +(clampedY / rect.height).toFixed(3);
    const ratio1 = +(1 - ratio0).toFixed(3);

    colWeights[0] = ratio0;
    colWeights[1] = ratio1;
    applyGridWeights();
    return;
  }

  const relX = clientX - rect.left;
  const totalWidth = rect.width;
  const minWidth = 160;

  if (currentLayout === 2) {
    const clampedX = Math.max(minWidth, Math.min(totalWidth - minWidth, relX));
    const r0 = +(clampedX / totalWidth).toFixed(3);
    const r1 = +(1 - r0).toFixed(3);
    colWeights[0] = r0;
    colWeights[1] = r1;
  } else if (currentLayout === 3) {
    const sumCurrent = colWeights[0] + colWeights[1] + colWeights[2];
    const w0Px = (colWeights[0] / sumCurrent) * totalWidth;
    const w1Px = (colWeights[1] / sumCurrent) * totalWidth;
    const w2Px = (colWeights[2] / sumCurrent) * totalWidth;

    if (activeResizerIndex === 0) {
      const pairWidth = w0Px + w1Px;
      const newW0 = Math.max(minWidth, Math.min(pairWidth - minWidth, relX));
      const newW1 = pairWidth - newW0;
      colWeights[0] = +(newW0 / totalWidth).toFixed(3);
      colWeights[1] = +(newW1 / totalWidth).toFixed(3);
      colWeights[2] = +(w2Px / totalWidth).toFixed(3);
    } else if (activeResizerIndex === 1) {
      const pairWidth = w1Px + w2Px;
      const newW1 = Math.max(minWidth, Math.min(pairWidth - minWidth, relX - w0Px));
      const newW2 = pairWidth - newW1;
      colWeights[0] = +(w0Px / totalWidth).toFixed(3);
      colWeights[1] = +(newW1 / totalWidth).toFixed(3);
      colWeights[2] = +(newW2 / totalWidth).toFixed(3);
    }
  }

  applyGridWeights();
}

function applyGridWeights() {
  const workspace = document.getElementById("workspace");
  workspace.style.setProperty("--col-0", `${colWeights[0]}fr`);
  workspace.style.setProperty("--col-1", `${colWeights[1]}fr`);
  workspace.style.setProperty("--col-2", `${colWeights[2]}fr`);
  workspace.style.setProperty("--row-0", `${colWeights[0]}fr`);
  workspace.style.setProperty("--row-1", `${colWeights[1]}fr`);
}

function resetGridWeights(cols) {
  colWeights = cols === 3 ? [1.2, 1, 1] : [1, 1, 1];
  applyGridWeights();
}

// 18. Chọn nhanh tỉ lệ chia khung 1 chạm (70/30, 50/50, 30/70)
function applyRatioPreset(leftWeight, rightWeight, clickedBtn = null) {
  exitZoomMode();
  if (currentLayout !== 2) {
    currentLayout = 2;
    document.getElementById("workspace").className = "grid-2";
    document.querySelectorAll(".sidebar .nav-btn[data-layout]").forEach(btn => {
      btn.classList.toggle("active", Number(btn.dataset.layout) === 2);
    });
  }

  colWeights = [leftWeight, rightWeight, 1];
  applyGridWeights();

  document.querySelectorAll(".ratio-btn").forEach(btn => btn.classList.remove("active"));
  if (clickedBtn) {
    clickedBtn.classList.add("active");
  }

  const leftPct = Math.round(leftWeight * 100);
  const rightPct = Math.round(rightWeight * 100);
  showToast(`Đã chia tỉ lệ khung ${leftPct}% / ${rightPct}%`);
}

function syncRatioButtonsUI() {
  const presetGroup = document.getElementById("ratio-presets");
  if (presetGroup) {
    presetGroup.classList.toggle("hidden", currentLayout === 1);
  }

  const r0 = Math.round((colWeights[0] / (colWeights[0] + colWeights[1])) * 100);
  const r1 = 100 - r0;
  const currentKey = `${r0}-${r1}`;

  document.querySelectorAll(".ratio-btn").forEach(btn => {
    btn.classList.toggle("active", currentLayout === 2 && btn.dataset.ratio === currentKey);
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 4000);
}

// Khởi chạy toàn bộ hệ thống
window.addEventListener("DOMContentLoaded", () => {
  loadConfigFromUrl();
  initDragAndDrop();
  initResizers();
  updateSidebarClock();
  setInterval(updateSidebarClock, 1000);
});