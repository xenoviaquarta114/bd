// Initialize Lucide Icons
lucide.createIcons();

// --- 1. Background Particles ---
const particlesContainer = document.getElementById('particles-container');
if (particlesContainer) {
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    const size = Math.random() * 10 + 5;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    particle.style.animationDuration = `${Math.random() * 3 + 3}s`;
    
    particlesContainer.appendChild(particle);
  }
}

// --- 2. Audio Player Logic ---
const bgMusic = document.getElementById('bgMusic');
const audioToggle = document.getElementById('audioToggle');
const iconPlay = document.getElementById('icon-play');
const iconPause = document.getElementById('icon-pause');
let isPlaying = false;
let audioStarted = false;

bgMusic.volume = 0.5;

function updateAudioUI() {
  if (isPlaying) {
    iconPlay.style.display = 'none';
    iconPause.style.display = 'block';
  } else {
    iconPlay.style.display = 'block';
    iconPause.style.display = 'none';
  }
}

bgMusic.addEventListener('play', () => {
  isPlaying = true;
  updateAudioUI();
});

bgMusic.addEventListener('pause', () => {
  isPlaying = false;
  updateAudioUI();
});

audioToggle.addEventListener('click', () => {
  audioStarted = true;
  if (isPlaying) {
    bgMusic.pause();
  } else {
    bgMusic.play().catch(e => console.log('Autoplay prevented', e));
  }
});


// --- 3. Page Transitions & Logic ---
const homePage = document.getElementById('home-page');
const wishesPage = document.getElementById('wishes-page');
const giftBox = document.getElementById('giftBox');
const giftLid = document.getElementById('giftLid');

// Wishes Data
const wishesData = [
  {
    text: "Semoga kamu panjang umur dan selalu diberikan kesehatan.",
    image: "https://worker.z.tools/api/proxy/media/laKCWapHOYsYBDJn2fAbWNil5HkBQPrOYOxwh4-wfJ_R3MhEi5-IZwd_Wle2kkDH61mEspJA7R7cnxS9ibvJQVuWnnWH4f7Q40CpwgbtS6hwsMUHZyyHW8AL9bpUzfMLg1dliMLJI-kMsJr4mwT6ZRi58HhLK-XeqwzCcvulBXfH5e-kZgQ"
  },
  {
    text: "Di hari yang spesial ini, aku mendoakan segala hal yang terbaik untukmu.",
    image: "https://worker.z.tools/api/proxy/media/x_o9TiGpBXoUjynugzs1UVBi7HDJmmxAOWSG1wro-0UE9JYmRsG3u60-g2kBB2Ru830C_pSthl9U9y46_owkm157fP59DJIe8xcQnp2xIcPTuCdM00Y-J6v6X77Nkn66Apk5bHWibksQCDPZStaAfk6n7zwgFMKOlX5GejYHmI4-tgUmW_o"
  },
  {
    text: "Semoga setiap langkah dan pilihan yang kamu ambil selalu membawa kebahagiaan untukmu.",
    image: "https://worker.z.tools/api/proxy/media/MUKochkuDqOCiptwMAEFfl6lkSQ0E6UBgCU9J55CsN7INrV0nAQ_TTX0Qvl0yaiL_PLcrDyF6GmQwiXzikVTqB8IjbAXD_7e0H6S7iE59VF-yIunbW70vW-CFM-ybnbxGopSSgmxeVdmddsbR_uELa-mRYqFeTpLJBHkG5AesAa0tOvtPCs"
  },
  {
    text: "Terima kasih sudah menjadi orang yang begitu baik bagi orang-orang di sekitarmu.",
    image: "https://worker.z.tools/api/proxy/media/4iEuTOnKjnxLcGC73BZdl3pZV7b4ApZ4nqJHIbMZB54g6hnoUVKg2wlsbsRVSHp-t_EzOtLqyvcRzJkh8w5Gro0s019eD0a_qtLUP-ZmG-xang6JLuACxbv9nSq7T_Y0lu3WwfzS07wmYzj9XuC5TBU_--oUu0WQSDFWUz3igpbaTsMRGQ8"
  },
  {
    text: "Semoga hari-hari ke depannya akan terus dipenuhi dengan kebahagiaan untukmu.",
    image: "https://worker.z.tools/api/proxy/media/mgqaxHvGTsSRpRoTli_7AxooXcMM6hTjoCGADGq9Ofpdn7mAc9_-pjctHqTjL9mNzfXtqVhS5I2PBRlh7-TM-rZizqKI72AkdkAtDM9FZUfifRE0iMZExVX2xxAGwMry_3a1IMyMTs-pL3yjjw9E5yg1tbugVdEl3J6RrhcJaFpD2dl4Lig"
  },
  {
    text: "Please always enjoy your life with full of happiness! ✨",
    image: "https://worker.z.tools/api/proxy/media/ae4x8pw9Oro8sFaCUQmtQx2-Ys0SVzb3EFINk66SRGObvWUmk48_CZGLS7POCE7uQnZyiWZ_Inpua_rBG-1O2HqY0BwyfM5ulLsmhzi2XJW5-37cXL8nDXFupRDqDzQ9PeHBY_zkQtdVeome2DNuWbYcLm1PV4U8bZjlE8hL13qJTapQZU4"
  }
];

let currentStep = 0;
const wishTextEl = document.getElementById('wish-text');
const wishImageEl = document.getElementById('wish-image');
const nextBtn = document.getElementById('next-btn');
const messageContainer = document.getElementById('message-container');

function updateWishesUI() {
  const wish = wishesData[currentStep];
  wishTextEl.textContent = wish.text;
  wishImageEl.src = wish.image;
  
  // Animasi re-render kecil dengan mengatur ulang kelas
  messageContainer.classList.remove('page-enter');
  void messageContainer.offsetWidth; // trigger reflow
  messageContainer.classList.add('page-enter');

  if (currentStep >= wishesData.length - 1) {
    nextBtn.style.display = 'none';
  } else {
    nextBtn.style.display = 'flex';
  }
}

// Handle Gift Click
giftBox.addEventListener('click', () => {
  // Start audio on first interaction
  if (!audioStarted) {
    audioStarted = true;
    bgMusic.play().catch(e => console.log('Audio autoplay prevented:', e));
  }

  // Animate Lid
  giftLid.classList.add('open');

  // Transition to wishes page after animation
  setTimeout(() => {
    homePage.style.display = 'none';
    wishesPage.style.display = 'block';
    updateWishesUI();
  }, 1000);
});

// Handle Next Button
nextBtn.addEventListener('click', () => {
  if (currentStep < wishesData.length - 1) {
    currentStep++;
    updateWishesUI();
  }
});
