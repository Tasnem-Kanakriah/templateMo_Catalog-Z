const videoBtn = document.getElementById("toggleBtn");
const video = document.querySelector('.video video');

// ? A condition is set to determine whether this item is present on this page or not, to avoid errors if the item is missing.
if (videoBtn && video) {
    videoBtn.addEventListener("click", clicked);
}

// ! this code

// function clicked() {
//     if (videoBtn.classList.contains('fa-pause')) {
//         console.log('video is Pause');
//         video.pause();
//         videoBtn.classList.remove('fa-pause');
//         videoBtn.classList.add('fa-play');
//     }
//     else {
//         console.log('video is Play');
//         video.play();
//         videoBtn.classList.remove('fa-play');
//         videoBtn.classList.add('fa-pause');
//     }
// }

// ! or this
function clicked() {
    if (video.paused) {
        console.log('Video is Paly');
        video.play();
        videoBtn.classList.remove('fa-play');
        videoBtn.classList.add('fa-pause');
    }
    else {
        console.log('Video is Pause');
        video.pause();
        videoBtn.classList.remove('fa-pause');
        videoBtn.classList.add('fa-play');
    }
}

// *

const navigationLinks = document.querySelectorAll('ul a');

window.addEventListener('DOMContentLoaded', () => {
    const savedTabId = localStorage.getItem('activeTabId');
    if (savedTabId) {
        const savedTab = document.getElementById(savedTabId);
        if (savedTab) {
            navigationLinks.forEach(el => el.style.borderBottom = 'none');
            savedTab.style.borderBottom = `solid 4px ${savedTab.dataset.color}`;
        }
    }
});

navigationLinks.forEach(link => {
    link.addEventListener('click', function () {
        localStorage.setItem('activeTabId', this.id);   
    });
});