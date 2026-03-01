// Complete Vibrant Data Arrays

// ABC Data
const abcData = [
    { id: 'A', title: 'Apple', trans: 'سیب', emoji: '🍎', color: '#ff3b30' },
    { id: 'B', title: 'Ball', trans: 'گیند', emoji: '⚽', color: '#007aff' },
    { id: 'C', title: 'Cat', trans: 'بلی', emoji: '🐱', color: '#34c759' },
    { id: 'D', title: 'Dog', trans: 'کتا', emoji: '🐶', color: '#ffcc00' },
    { id: 'E', title: 'Elephant', trans: 'ہاتھی', emoji: '🐘', color: '#af52de' },
    { id: 'F', title: 'Fish', trans: 'مچھلی', emoji: '🐟', color: '#ff9500' },
    { id: 'G', title: 'Grapes', trans: 'انگور', emoji: '🍇', color: '#5856d6' },
    { id: 'H', title: 'Hat', trans: 'ٹوپی', emoji: '🎩', color: '#ff2d55' },
    { id: 'I', title: 'Ice Cream', trans: 'آئس کریم', emoji: '🍦', color: '#00c7be' },
    { id: 'J', title: 'Juice', trans: 'جوس', emoji: '🧃', color: '#ff3b30' },
    { id: 'K', title: 'Kite', trans: 'پتنگ', emoji: '🪁', color: '#007aff' },
    { id: 'L', title: 'Lion', trans: 'شیر', emoji: '🦁', color: '#ffcc00' },
    { id: 'M', title: 'Monkey', trans: 'بندر', emoji: '🐒', color: '#8b4513' },
    { id: 'N', title: 'Nest', trans: 'گھونسلا', emoji: '🪹', color: '#34c759' },
    { id: 'O', title: 'Orange', trans: 'مالٹا', emoji: '🍊', color: '#ff9500' },
    { id: 'P', title: 'Parrot', trans: 'طوطا', emoji: '🦜', color: '#34c759' },
    { id: 'Q', title: 'Queen', trans: 'ملکہ', emoji: '👑', color: '#af52de' },
    { id: 'R', title: 'Rabbit', trans: 'خرگوش', emoji: '🐰', color: '#ff2d55' },
    { id: 'S', title: 'Sun', trans: 'سورج', emoji: '☀️', color: '#ffcc00' },
    { id: 'T', title: 'Tiger', trans: 'چیتا', emoji: '🐯', color: '#ff9500' },
    { id: 'U', title: 'Umbrella', trans: 'چھتری', emoji: '☂️', color: '#af52de' },
    { id: 'V', title: 'Van', trans: 'وین', emoji: '🚐', color: '#007aff' },
    { id: 'W', title: 'Watch', trans: 'گھڑی', emoji: '⌚', color: '#5856d6' },
    { id: 'X', title: 'Xylophone', trans: 'زائلو فون', emoji: '🎼', color: '#ff2d55' },
    { id: 'Y', title: 'Yoyo', trans: 'یویو', emoji: '🪀', color: '#ff3b30' },
    { id: 'Z', title: 'Zebra', trans: 'زیبرا', emoji: '🦓', color: '#333333' }
];

// Urdu Data (Expanded)
const urduData = [
    { id: 'ا', title: 'انار', emoji: '🍒', color: '#ff3b30' },
    { id: 'ب', title: 'بلی', emoji: '🐈', color: '#ff9500' },
    { id: 'پ', title: 'پتنگ', emoji: '🪁', color: '#ffcc00' },
    { id: 'ت', title: 'تتلی', emoji: '🦋', color: '#34c759' },
    { id: 'ٹ', title: 'ٹماٹر', emoji: '🍅', color: '#ff2d55' },
    { id: 'ث', title: 'ثمر', emoji: '🍎', color: '#007aff' },
    { id: 'ج', title: 'جہاز', emoji: '✈️', color: '#5856d6' },
    { id: 'چ', title: 'چاند', emoji: '🌙', color: '#ffcc00' },
    { id: 'ح', title: 'حلوہ', emoji: '🍲', color: '#af52de' },
    { id: 'خ', title: 'خربوزہ', emoji: '🍈', color: '#34c759' },
    { id: 'د', title: 'درخت', emoji: '🌳', color: '#00c7be' },
    { id: 'ڈ', title: 'ڈول', emoji: '🪣', color: '#007aff' },
    { id: 'ذ', title: 'ذخیرہ', emoji: '📦', color: '#ff9500' },
    { id: 'ر', title: 'ریل گاڑی', emoji: '🚂', color: '#ff3b30' },
    { id: 'ڑ', title: 'پہاڑ', emoji: '⛰️', color: '#8b4513' },
    { id: 'ز', title: 'زرافہ', emoji: '🦒', color: '#ffcc00' },
    { id: 'ژ', title: 'ژالہ باری', emoji: '🌨️', color: '#00c7be' },
    { id: 'س', title: 'سیب', emoji: '🍏', color: '#34c759' },
    { id: 'ش', title: 'شیر', emoji: '🦁', color: '#ff9500' },
    { id: 'ص', title: 'صندوق', emoji: '💼', color: '#8b4513' },
    { id: 'ض', title: 'ضعیف', emoji: '👴', color: '#af52de' },
    { id: 'ط', title: 'طوطا', emoji: '🦜', color: '#34c759' },
    { id: 'ظ', title: 'ظروف', emoji: '🏺', color: '#ff9500' },
    { id: 'ع', title: 'عینک', emoji: '👓', color: '#5856d6' },
    { id: 'غ', title: 'غبارہ', emoji: '🎈', color: '#ff2d55' },
    { id: 'ف', title: 'فوارہ', emoji: '⛲', color: '#007aff' },
    { id: 'ق', title: 'قلم', emoji: '🖊️', color: '#00c7be' },
    { id: 'ک', title: 'کبوتر', emoji: '🕊️', color: '#af52de' },
    { id: 'گ', title: 'گائے', emoji: '🐄', color: '#ff9500' },
    { id: 'ل', title: 'لومڑی', emoji: '🦊', color: '#ff3b30' },
    { id: 'م', title: 'مور', emoji: '🦚', color: '#007aff' },
    { id: 'ن', title: 'ناریل', emoji: '🥥', color: '#8b4513' },
    { id: 'و', title: 'ورق', emoji: '📄', color: '#34c759' },
    { id: 'ہ', title: 'ہاتھی', emoji: '🐘', color: '#af52de' },
    { id: 'ی', title: 'یکہ', emoji: '🐴', color: '#ffcc00' }
];

// Math Data (1 to 10)
const mathData = [
    { id: '1', title: 'One', emoji: '⭐', color: '#ff3b30', items: 1 },
    { id: '2', title: 'Two', emoji: '🎈', color: '#ff9500', items: 2 },
    { id: '3', title: 'Three', emoji: '🍎', color: '#ffcc00', items: 3 },
    { id: '4', title: 'Four', emoji: '🦋', color: '#34c759', items: 4 },
    { id: '5', title: 'Five', emoji: '🚗', color: '#00c7be', items: 5 },
    { id: '6', title: 'Six', emoji: '⚽', color: '#007aff', items: 6 },
    { id: '7', title: 'Seven', emoji: '🧸', color: '#5856d6', items: 7 },
    { id: '8', title: 'Eight', emoji: '🍦', color: '#af52de', items: 8 },
    { id: '9', title: 'Nine', emoji: '🍩', color: '#ff2d55', items: 9 },
    { id: '10', title: 'Ten', emoji: '🌟', color: '#ffcc00', items: 10 }
];

// Initialize Swiper
const swiper = new Swiper(".heroSwiper", {
    spaceBetween: 30,
    centeredSlides: true,
    autoplay: {
        delay: 4500,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    loop: true,
    effect: 'cube', // makes it more playful
    cubeEffect: {
        shadow: true,
        slideShadows: true,
        shadowOffset: 20,
        shadowScale: 0.94,
    },
});

// Sound Effects (Optional placeholders to make it feel alive)
const clickSound = new Audio('https://www.soundjay.com/buttons/sounds/button-3.mp3');

// Render Circle Elements
function renderCircles(containerId, dataArray, isUrdu = false) {
    const container = document.getElementById(containerId);

    dataArray.forEach((item, index) => {
        const circleWrapper = document.createElement('div');
        circleWrapper.className = 'circle-wrapper';
        circleWrapper.style.animationDelay = `${index * 0.05}s`;

        const circle = document.createElement('div');
        circle.className = 'circle-item pop-in';
        // Use a vibrant gradient background
        circle.style.background = `radial-gradient(circle at 30% 30%, #ffffff 0%, ${item.color} 40%, ${shadeColor(item.color, -20)} 100%)`;
        circle.style.boxShadow = `0 10px 20px ${item.color}80, inset 0 -5px 15px rgba(0,0,0,0.2)`;

        if (isUrdu) circle.classList.add('urdu-font');

        circle.innerHTML = `<span>${item.id}</span>`;

        circle.addEventListener('click', () => {
            try {
                var p = clickSound.play();
                if (p !== undefined) p.catch(() => { });
            } catch (e) { }
            openModal(item, isUrdu);
        });

        circleWrapper.appendChild(circle);
        container.appendChild(circleWrapper);
    });
}

// Utility to darken/lighten color slightly for 3D effect
function shadeColor(color, percent) {
    var R = parseInt(color.substring(1, 3), 16);
    var G = parseInt(color.substring(3, 5), 16);
    var B = parseInt(color.substring(5, 7), 16);

    R = parseInt(R * (100 + percent) / 100);
    G = parseInt(G * (100 + percent) / 100);
    B = parseInt(B * (100 + percent) / 100);

    R = (R < 255) ? R : 255;
    G = (G < 255) ? G : 255;
    B = (B < 255) ? B : 255;

    var RR = ((R.toString(16).length == 1) ? "0" + R.toString(16) : R.toString(16));
    var GG = ((G.toString(16).length == 1) ? "0" + G.toString(16) : G.toString(16));
    var BB = ((B.toString(16).length == 1) ? "0" + B.toString(16) : B.toString(16));

    return "#" + RR + GG + BB;
}


// Modal Logic
const modal = document.getElementById('itemModal');
const closeBtn = document.querySelector('.close-btn');
const modalBody = document.getElementById('modal-body');

function openModal(item, isUrdu) {
    modal.style.display = 'flex';

    // Change modal styles dynamically based on item color
    const modalContent = document.querySelector('.modal-content');
    modalContent.style.border = `15px solid ${item.color}`;
    modalContent.style.boxShadow = `0 0 50px ${item.color}, 0 20px 50px rgba(0,0,0,0.5)`;
    modalContent.style.background = `radial-gradient(circle, #ffffff 60%, ${item.color}20 100%)`;

    let htmlContent = '';

    if (isUrdu) {
        htmlContent = `
            <div class="modal-emoji shake-animation">${item.emoji}</div>
            <h2 style="color: ${item.color}; font-size: 8rem;" class="urdu-font">${item.id}</h2>
            <h3 class="urdu-font" style="font-size: 4rem; margin-top:-20px; color:#222;">${item.id} سے ${item.title}</h3>
        `;
    } else if (item.items) {
        // Math representation
        htmlContent = `
            <h2 style="color: ${item.color}; font-size: 6rem;">${item.id}</h2>
            <h3 style="font-size: 3rem; color: #333;">${item.title}</h3>
            <div style="display:flex; justify-content:center; gap:20px; flex-wrap:wrap; margin-top:30px; font-size:4rem;">
        `;
        // generate multiple emojis corresponding to the number
        for (let i = 0; i < item.items; i++) {
            htmlContent += `<div class="bounce-item bounce-delay-${i % 5}">${item.emoji}</div>`;
        }
        htmlContent += `</div>`;
    } else {
        // ABC representation
        htmlContent = `
            <div class="modal-emoji bounce-animation">${item.emoji}</div>
            <h2 style="color: ${item.color}; font-size: 8rem;">${item.id}</h2>
            <h3 style="font-size: 3.5rem; color: #222; margin-top:-20px;">${item.id} is for ${item.title}</h3>
            <p class="urdu-font" style="font-size:3rem; color:#e84393; font-weight:bold; margin-top:10px;">(${item.trans})</p>
        `;
    }

    modalBody.innerHTML = htmlContent;

    // Trigger animations
    const contentBox = document.querySelector('.modal-content');
    contentBox.classList.remove('bounce-in');
    void contentBox.offsetWidth; // trigger reflow
    contentBox.classList.add('bounce-in');
}

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Setup Initial Content
document.addEventListener('DOMContentLoaded', () => {
    renderCircles('abc-container', abcData, false);
    renderCircles('urdu-container', urduData, true);
    renderCircles('math-container', mathData, false);
});
