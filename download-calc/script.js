const translations = {
    tr: {
        pageTitle: 'Modern İndirme Süresi Hesaplayıcı',
        title: 'İndirme Süresi Hesaplayıcı',
        fileSizeLabel: 'Dosya Boyutu',
        speedLabel: 'İnternet Hızı',
        speedPlaceholder: 'Hızınızı seçin...',
        calculateButton: 'HESAPLA',
        calculatingButton: 'BAĞLANIYOR...',
        resultLabel: 'Tahmini Süre',
        loadingSteps: [
            'Sunucuya bağlanıyor...',
            'Paketler alınıyor...',
            'Gönder/al tamamlandı.'
        ],
        invalidSize: 'Lütfen dosya boyutunu giriniz.',
        invalidSpeed: 'Lütfen listeden bir internet hızı seçiniz.',
        lessThanSecond: '1 saniyeden az',
        day: 'gün',
        hour: 'sa',
        minute: 'dk',
        second: 'sn',
        darkModeOn: 'Karanlık modu aç',
        darkModeOff: 'Karanlık modu kapat',
        settingsLabel: 'Uygulama ayarları',
        languageLabel: 'Dil seçimi'
    },
    en: {
        pageTitle: 'Modern Download Time Calculator',
        title: 'Download Time Calculator',
        fileSizeLabel: 'File Size',
        speedLabel: 'Internet Speed',
        speedPlaceholder: 'Choose your speed...',
        calculateButton: 'CALCULATE',
        calculatingButton: 'CONNECTING...',
        resultLabel: 'Estimated Time',
        loadingSteps: [
            'Connecting to server...',
            'Receiving packets...',
            'Send/receive complete.'
        ],
        invalidSize: 'Please enter the file size.',
        invalidSpeed: 'Please choose an internet speed from the list.',
        lessThanSecond: 'Less than 1 second',
        day: 'day',
        hour: 'hr',
        minute: 'min',
        second: 'sec',
        darkModeOn: 'Turn on dark mode',
        darkModeOff: 'Turn off dark mode',
        settingsLabel: 'Application settings',
        languageLabel: 'Language selection'
    }
};

let currentLanguage = localStorage.getItem('language') || 'tr';
let calculationTimer;
let loadingStepTimers = [];

document.addEventListener('DOMContentLoaded', () => {
    setupCustomSelects();
    setupLanguageButtons();
    setupThemeToggle();
    applyLanguage(currentLanguage);

    document.getElementById('calcBtn').addEventListener('click', calculateTime);
});

function setupLanguageButtons() {
    document.querySelectorAll('.flag-button').forEach(button => {
        button.addEventListener('click', () => {
            setLanguage(button.dataset.language);
        });
    });
}

function setupCustomSelects() {
    const customSelects = document.querySelectorAll('.custom-select');
    const hiddenInputMap = {
        speedSelect: 'selectedSpeedValue',
        unitSelect: 'selectedUnitValue'
    };

    customSelects.forEach(select => {
        const trigger = select.querySelector('.select-trigger');
        const options = select.querySelectorAll('.option');
        const triggerText = select.querySelector('.select-trigger span');
        const hiddenInputId = hiddenInputMap[select.id];
        const hiddenInput = hiddenInputId ? document.getElementById(hiddenInputId) : null;

        trigger.addEventListener('click', (e) => {
            customSelects.forEach(otherSelect => {
                if (otherSelect !== select) otherSelect.classList.remove('open');
            });
            select.classList.toggle('open');
            e.stopPropagation();
        });

        options.forEach(option => {
            option.addEventListener('click', () => {
                options.forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');

                triggerText.textContent = option.textContent;
                triggerText.classList.remove('placeholder');

                if (hiddenInput) hiddenInput.value = option.dataset.value;

                select.classList.remove('open');
            });
        });
    });

    document.addEventListener('click', () => {
        customSelects.forEach(select => select.classList.remove('open'));
    });
}

function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const storedTheme = localStorage.getItem('theme');
    const initialTheme = storedTheme || 'light';

    applyTheme(initialTheme);

    themeToggle.addEventListener('click', () => {
        const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
        applyTheme(nextTheme);
        localStorage.setItem('theme', nextTheme);
    });
}

function applyTheme(theme) {
    const themeToggle = document.getElementById('themeToggle');
    const isDark = theme === 'dark';

    document.body.classList.toggle('dark-mode', isDark);
    themeToggle.setAttribute('aria-label', translations[currentLanguage][isDark ? 'darkModeOff' : 'darkModeOn']);
    themeToggle.setAttribute('aria-pressed', String(isDark));
}

function setLanguage(language) {
    currentLanguage = language;
    localStorage.setItem('language', language);
    applyLanguage(language);
}

function applyLanguage(language) {
    const dictionary = translations[language];
    const selectedSpeedOption = document.querySelector('#speedSelect .option.selected');
    const speedTriggerText = document.querySelector('#speedSelect .select-trigger span');

    document.documentElement.lang = language;
    document.title = dictionary.pageTitle;
    document.querySelector('.settings-bar').setAttribute('aria-label', dictionary.settingsLabel);
    document.querySelector('.language-flags').setAttribute('aria-label', dictionary.languageLabel);

    document.querySelectorAll('[data-i18n]').forEach(element => {
        element.textContent = dictionary[element.dataset.i18n];
    });

    const loadingLabel = document.getElementById('loadingLabel');
    if (loadingLabel.style.display === 'block') {
        const activeStep = Number(loadingLabel.dataset.step || 0);
        loadingLabel.textContent = dictionary.loadingSteps[activeStep];
    }

    document.querySelectorAll('#speedSelect .option').forEach(option => {
        option.textContent = option.dataset[`speedLabel${capitalize(language)}`];
    });

    document.querySelectorAll('.flag-button').forEach(button => {
        const isActive = button.dataset.language === language;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    if (selectedSpeedOption && document.getElementById('selectedSpeedValue').value) {
        speedTriggerText.textContent = selectedSpeedOption.textContent;
    } else {
        speedTriggerText.textContent = dictionary.speedPlaceholder;
        speedTriggerText.classList.add('placeholder');
    }

    const calcBtn = document.getElementById('calcBtn');
    if (calcBtn.disabled) {
        calcBtn.textContent = dictionary.calculatingButton;
    }

    applyTheme(document.body.classList.contains('dark-mode') ? 'dark' : 'light');
}

function calculateTime() {
    const size = parseFloat(document.getElementById('fileSize').value);
    const unit = document.getElementById('selectedUnitValue').value;
    const speedMbps = parseFloat(document.getElementById('selectedSpeedValue').value);
    const dictionary = translations[currentLanguage];
    const calcBtn = document.getElementById('calcBtn');

    if (isNaN(size) || size <= 0) {
        alert(dictionary.invalidSize);
        return;
    }

    if (isNaN(speedMbps)) {
        alert(dictionary.invalidSpeed);
        return;
    }

    let bytes = 0;
    if (unit === 'KB') bytes = size * 1024;
    else if (unit === 'MB') bytes = size * 1024 * 1024;
    else if (unit === 'GB') bytes = size * 1024 * 1024 * 1024;
    else if (unit === 'TB') bytes = size * 1024 * 1024 * 1024 * 1024;

    const totalBits = bytes * 8;
    const speedBps = speedMbps * 1000000;
    const totalSeconds = totalBits / speedBps;

    showConnectionAnimation();
    calcBtn.disabled = true;
    calcBtn.textContent = dictionary.calculatingButton;

    window.clearTimeout(calculationTimer);
    calculationTimer = window.setTimeout(() => {
        showResult(formatTime(totalSeconds));
        calcBtn.disabled = false;
        calcBtn.textContent = translations[currentLanguage].calculateButton;
    }, 2200);
}

function showConnectionAnimation() {
    const resultBox = document.getElementById('resultBox');
    const resultText = document.getElementById('resultText');
    const resultLabel = resultBox.querySelector('.result-label');
    const loadingLabel = document.getElementById('loadingLabel');
    const dialupLoader = document.getElementById('dialupLoader');

    loadingStepTimers.forEach(timer => window.clearTimeout(timer));
    loadingStepTimers = [];

    dialupLoader.style.display = 'flex';
    loadingLabel.style.display = 'block';
    setLoadingStep(0);
    resultLabel.style.display = 'none';
    resultText.style.display = 'none';
    resultText.innerText = '--';
    resultBox.style.display = 'block';

    loadingStepTimers.push(window.setTimeout(() => setLoadingStep(1), 750));
    loadingStepTimers.push(window.setTimeout(() => setLoadingStep(2), 1500));
}

function showResult(timeString) {
    const resultBox = document.getElementById('resultBox');
    const resultText = document.getElementById('resultText');
    const resultLabel = resultBox.querySelector('.result-label');
    const loadingLabel = document.getElementById('loadingLabel');
    const dialupLoader = document.getElementById('dialupLoader');

    dialupLoader.style.display = 'none';
    loadingLabel.style.display = 'none';
    loadingStepTimers.forEach(timer => window.clearTimeout(timer));
    loadingStepTimers = [];
    resultLabel.style.display = 'block';
    resultText.style.display = 'block';
    resultText.innerText = timeString;
}

function setLoadingStep(stepIndex) {
    const loadingLabel = document.getElementById('loadingLabel');

    loadingLabel.dataset.step = stepIndex;
    loadingLabel.textContent = translations[currentLanguage].loadingSteps[stepIndex];
}

function formatTime(seconds) {
    const dictionary = translations[currentLanguage];

    if (seconds < 1) return dictionary.lessThanSecond;
    seconds = Math.round(seconds);

    const d = Math.floor(seconds / (3600 * 24));
    const h = Math.floor((seconds % (3600 * 24)) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);

    let result = [];
    if (d > 0) result.push(`${d} ${dictionary.day}`);
    if (h > 0) result.push(`${h} ${dictionary.hour}`);
    if (m > 0) result.push(`${m} ${dictionary.minute}`);
    if (s > 0 || result.length === 0) result.push(`${s} ${dictionary.second}`);

    return result.slice(0, 2).join(' ');
}

function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}
