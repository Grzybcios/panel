document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    // Language Dropdown Elements
    const langDropdown = document.getElementById('langDropdown');
    const langBtn = langDropdown.querySelector('.lang-btn');
    const langMenu = langDropdown.querySelector('.lang-menu');
    const currentFlag = langDropdown.querySelector('.current-flag');
    const currentLangText = langDropdown.querySelector('.current-lang');
    const langOptions = langDropdown.querySelectorAll('.lang-option');

    // --- Theme Logic ---
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        htmlElement.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // --- Language Logic ---
    let currentLang = localStorage.getItem('lang') || 'en';
    const flags = {
        en: '🇬🇧',
        pl: '🇵🇱'
    };

    function updateLanguage(lang) {
        // Update all elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang] && translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });

        // Update aria-labels
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const key = el.getAttribute('data-i18n-aria');
            if (translations[lang] && translations[lang][key]) {
                el.setAttribute('aria-label', translations[lang][key]);
            }
        });

        // Update Dropdown UI
        currentFlag.innerText = flags[lang];
        currentLangText.innerText = lang.toUpperCase();

        // Save preference
        localStorage.setItem('lang', lang);
        htmlElement.setAttribute('lang', lang);
        currentLang = lang;
    }

    // Initialize Language
    updateLanguage(currentLang);

    // Dropdown Interaction
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        langDropdown.classList.remove('active');
    });

    // Option Selection
    langOptions.forEach(option => {
        option.addEventListener('click', () => {
            const selectedLang = option.getAttribute('data-lang');
            updateLanguage(selectedLang);
            langDropdown.classList.remove('active');
        });
    });

    // --- Auth Logic (Mock) ---
    function getTranslation(key) {
        return translations[currentLang][key] || key;
    }

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const button = loginForm.querySelector('button[type="submit"]');
            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            const originalText = button.innerText;

            if (!emailInput.value || !passwordInput.value) {
                alert(getTranslation('alert_fill_fields'));
                return;
            }

            button.disabled = true;
            button.innerText = getTranslation('auth_authenticating');
            button.style.opacity = '0.7';

            try {
                if (CONFIG.ENABLE_LOGS) console.log(`Login attempt: ${CONFIG.API_BASE_URL}/login`);
                await new Promise(resolve => setTimeout(resolve, 1500));

                button.innerText = getTranslation('auth_redirecting');
                button.style.backgroundColor = '#10B981';

                setTimeout(() => {
                    alert(getTranslation('login_success_msg'));
                    button.disabled = false;
                    button.innerText = originalText;
                    updateLanguage(currentLang);
                    button.style.backgroundColor = '';
                    button.style.opacity = '1';
                    loginForm.reset();
                }, 500);
            } catch (error) {
                console.error('Login error:', error);
                button.innerText = getTranslation('auth_error');
                button.style.backgroundColor = '#EF4444';
                setTimeout(() => {
                    button.disabled = false;
                    button.innerText = originalText;
                    updateLanguage(currentLang);
                    button.style.backgroundColor = '';
                    button.style.opacity = '1';
                }, 2000);
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const button = registerForm.querySelector('button[type="submit"]');
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const passwordInput = document.getElementById('password');
            const confirmPasswordInput = document.getElementById('confirm-password');
            const originalText = button.innerText;

            if (!nameInput.value || !emailInput.value || !passwordInput.value || !confirmPasswordInput.value) {
                alert(getTranslation('alert_fill_fields'));
                return;
            }

            if (passwordInput.value !== confirmPasswordInput.value) {
                alert(getTranslation('alert_passwords_mismatch'));
                return;
            }

            button.disabled = true;
            button.innerText = getTranslation('auth_creating');
            button.style.opacity = '0.7';

            try {
                if (CONFIG.ENABLE_LOGS) console.log(`Register attempt: ${CONFIG.API_BASE_URL}/register`);
                await new Promise(resolve => setTimeout(resolve, 1500));

                button.innerText = getTranslation('auth_success');
                button.style.backgroundColor = '#10B981';

                setTimeout(() => {
                    alert(getTranslation('register_success_msg'));
                    button.disabled = false;
                    button.innerText = originalText;
                    updateLanguage(currentLang);
                    button.style.backgroundColor = '';
                    button.style.opacity = '1';
                    registerForm.reset();
                    window.location.href = 'index.html';
                }, 500);
            } catch (error) {
                console.error('Register error:', error);
                button.innerText = getTranslation('auth_error');
                button.style.backgroundColor = '#EF4444';
                setTimeout(() => {
                    button.disabled = false;
                    button.innerText = originalText;
                    updateLanguage(currentLang);
                    button.style.backgroundColor = '';
                    button.style.opacity = '1';
                }, 2000);
            }
        });
    }
});
