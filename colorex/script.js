const hexInput = document.getElementById('hex-input');
const rgbInput = document.getElementById('rgb-input');
const btn = document.getElementById('generate-btn');
const paletteContainer = document.getElementById('palette-container');
const toast = document.getElementById('toast');

// Rastgele Sayı
function getRandomNumber(limit) {
    return Math.floor(Math.random() * limit);
}

// RGB to HEX Dönüştürücü
function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
}

// Kontrast Rengi Hesapla (Siyah mı Beyaz mı?)
function getContrastColor(r, g, b) {
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? '#000000' : '#ffffff';
}

// --- ANA RENK ÜRETİMİ ---
function generateColor() {
    const r = getRandomNumber(256);
    const g = getRandomNumber(256);
    const b = getRandomNumber(256);

    const hex = rgbToHex(r, g, b);
    const rgb = `rgb(${r}, ${g}, ${b})`;

    updateMainUI(hex, rgb, r, g, b);
    generatePalette(r, g, b);
}

// --- UI GÜNCELLEME ---
function updateMainUI(hex, rgb, r, g, b) {
    // Sadece focus olmayan inputları güncelle (Kullanıcı yazarken karışma)
    if (document.activeElement !== hexInput) hexInput.value = hex;
    if (document.activeElement !== rgbInput) rgbInput.value = rgb;
    
    // CSS Değişkenleri
    document.documentElement.style.setProperty('--bg-color', hex);
    const textColor = getContrastColor(r, g, b);
    document.documentElement.style.setProperty('--text-color', textColor);
}

// --- HEX INPUT DİNLEYİCİSİ ---
hexInput.addEventListener('input', (e) => {
    let hex = e.target.value;
    if (!hex.startsWith('#')) hex = '#' + hex;

    // Geçerli HEX kontrolü
    if (/^#[0-9A-Fa-f]{6}$/i.test(hex)) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        
        // Arka planı ve paleti güncelle
        document.documentElement.style.setProperty('--bg-color', hex);
        const textColor = getContrastColor(r, g, b);
        document.documentElement.style.setProperty('--text-color', textColor);
        
        rgbInput.value = `rgb(${r}, ${g}, ${b})`;
        generatePalette(r, g, b);
    }
});

// --- RGB INPUT DİNLEYİCİSİ ---
rgbInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase();
    const match = val.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
    
    if (match) {
        const r = parseInt(match[1]);
        const g = parseInt(match[2]);
        const b = parseInt(match[3]);

        if (r <= 255 && g <= 255 && b <= 255) {
            const hex = rgbToHex(r, g, b);
            
            document.documentElement.style.setProperty('--bg-color', hex);
            const textColor = getContrastColor(r, g, b);
            document.documentElement.style.setProperty('--text-color', textColor);

            hexInput.value = hex;
            generatePalette(r, g, b);
        }
    }
});

// --- YAN PANEL PALET ÜRETİMİ ---
function generatePalette(r, g, b) {
    paletteContainer.innerHTML = '';
    
    const variations = [
        { factor: 0.9, name: 'Ultra Açık' },
        { factor: 0.6, name: 'Açık' },
        { factor: -0.2, name: 'Koyu' },
        { factor: -0.5, name: 'Ultra Koyu' }
    ];

    variations.forEach(v => {
        let newR, newG, newB;
        if (v.factor > 0) { // Tint
            newR = Math.round(r + (255 - r) * v.factor);
            newG = Math.round(g + (255 - g) * v.factor);
            newB = Math.round(b + (255 - b) * v.factor);
        } else { // Shade
            const f = 1 + v.factor;
            newR = Math.round(r * f);
            newG = Math.round(g * f);
            newB = Math.round(b * f);
        }
        createColorBox(newR, newG, newB, v.name);
    });
}

function createColorBox(r, g, b, name) {
    const hex = rgbToHex(r, g, b);
    const textColor = getContrastColor(r, g, b);

    const box = document.createElement('div');
    box.className = 'color-box';
    box.style.backgroundColor = hex;
    box.style.color = textColor;
    box.onclick = () => copyToClipboardText(hex);

    box.innerHTML = `
        <span style="font-size:0.8rem; opacity:0.8">${name}</span>
        <span class="box-hex">${hex}</span>
    `;
    paletteContainer.appendChild(box);
}

// --- KOPYALAMA İŞLEMİ ---
function copyToClipboard(type) {
    const text = type === 'hex' ? hexInput.value : rgbInput.value;
    copyToClipboardText(text);
}

function copyToClipboardText(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`Kopyalandı: ${text}`);
    });
}

// Bildirim Göster (Toast)
function showToast(message) {
    toast.innerText = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

btn.addEventListener('click', generateColor);
generateColor(); // Başlangıçta çalıştır