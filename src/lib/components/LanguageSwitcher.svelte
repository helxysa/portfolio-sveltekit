<script>
    import { getTranslation } from '$lib/translation.js';

    export let currentLang = 'pt';
    export let onLanguageChange = () => {};

    $: t = getTranslation(currentLang);

    function toggleLanguage() {
        const newLang = currentLang === 'pt' ? 'en' : 'pt';
        onLanguageChange(newLang);
    }
</script>

<div class="language-switcher">
    <button class="lang-btn" on:click={toggleLanguage}>
        {currentLang === 'pt' ? 'EN' : 'PT'}
    </button>
</div>

<style>
    .language-switcher {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1000;
    }

    .lang-btn {
        background: #8b5cf6;
        color: white;
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        font-size: 14px;
        font-weight: bold;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        transition: all 0.2s ease;
    }

    .lang-btn:hover {
        background: #7c3aed;
        transform: scale(1.05);
    }

    @media (max-width: 768px) {
        .language-switcher {
            top: 10px;
            right: 10px;
        }

        .lang-btn {
            width: 36px;
            height: 36px;
            font-size: 12px;
        }
    }
</style>