import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    :root {
        color-scheme: light;

        --bg: #F2EFF7;
        --header: #D4C5EC;
        --header-gradient:
            radial-gradient(80% 120% at 15% 0%, rgba(167, 139, 250, 0.38) 0%, transparent 65%),
            radial-gradient(70% 100% at 85% 0%, rgba(244, 114, 182, 0.22) 0%, transparent 60%),
            linear-gradient(180deg, #E6DCF8 0%, #D4C5EC 100%);
        --surface: #FFFFFF;
        --surface-translucent: rgba(255, 255, 255, 0.78);
        --border: rgba(26, 20, 40, 0.10);
        --text: #1B1922;
        --text-muted: #57525F;
        --accent: #7C3AED;
        --accent-soft: rgba(124, 58, 237, 0.14);
        --accent-warm: rgba(236, 72, 153, 0.12);
        --accent-border: rgba(124, 58, 237, 0.35);
        --header-text: #241B38;
        --header-control-bg: rgba(255, 255, 255, 0.55);
        --header-control-border: rgba(36, 27, 56, 0.16);
        --header-control-hover: #6D28D9;
        --header-shadow: rgba(42, 28, 74, 0.14);
        --card-shadow: 0 1px 2px rgba(26, 20, 40, 0.05), 0 10px 30px rgba(26, 20, 40, 0.08);
        --card-shadow-hover: 0 14px 36px rgba(26, 20, 40, 0.14);
        --avatar-shadow: 0 10px 26px rgba(26, 20, 40, 0.20);
        --icon-filter: brightness(0);
    }

    [data-theme="dark"] {
        color-scheme: dark;

        --bg: #0B0B10;
        --header: #181624;
        --header-gradient:
            radial-gradient(80% 120% at 15% 0%, rgba(139, 92, 246, 0.28) 0%, transparent 65%),
            radial-gradient(70% 100% at 85% 0%, rgba(236, 72, 153, 0.18) 0%, transparent 60%),
            linear-gradient(180deg, #231E35 0%, #181624 100%);
        --surface: #1A1A22;
        --surface-translucent: rgba(26, 26, 34, 0.65);
        --border: rgba(255, 255, 255, 0.09);
        --text: #F4F4F5;
        --text-muted: #A1A1AA;
        --accent: #8B5CF6;
        --accent-soft: rgba(139, 92, 246, 0.22);
        --accent-warm: rgba(236, 72, 153, 0.15);
        --accent-border: rgba(139, 92, 246, 0.50);
        --header-text: #F4F4F5;
        --header-control-bg: rgba(255, 255, 255, 0.06);
        --header-control-border: rgba(255, 255, 255, 0.12);
        --header-control-hover: #C4B5FD;
        --header-shadow: rgba(0, 0, 0, 0.55);
        --card-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
        --card-shadow-hover: 0 14px 34px rgba(0, 0, 0, 0.50);
        --avatar-shadow: 0 10px 26px rgba(0, 0, 0, 0.50);
        --icon-filter: none;
    }

    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: 'Nunito', sans-serif;        
    }

    html {
        scroll-behavior: smooth;
    }

    body {     
        min-height: 100vh;
        background-color: var(--bg);
        background-image:
            radial-gradient(55% 45% at 12% 38%, var(--accent-soft), transparent 72%),
            radial-gradient(55% 45% at 88% 72%, var(--accent-warm), transparent 72%);
        background-repeat: no-repeat;
        background-attachment: fixed;
        color: var(--text);
        transition: background-color 0.25s ease, color 0.25s ease;
    }

    a {
        text-decoration: none;
        color: inherit;
    }

    a:focus-visible,
    button:focus-visible {
        outline: 3px solid var(--accent);
        outline-offset: 4px;
        border-radius: 6px;
    }

    @media (prefers-reduced-motion: reduce) {
        html {
            scroll-behavior: auto;
        }

        *,
        *::before,
        *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }
`;
