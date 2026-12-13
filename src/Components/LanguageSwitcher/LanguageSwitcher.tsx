import { useLanguage } from "../../i18n/LanguageContext"
import { FlagButton, Group } from "./style"

const BrazilFlag = () => (
    <svg viewBox="0 0 60 42" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <rect width="60" height="42" fill="#009C3B" />
        <polygon points="30,4.5 55.5,21 30,37.5 4.5,21" fill="#FFDF00" />
        <circle cx="30" cy="21" r="7.8" fill="#002776" />
        <path
            d="M22.8 18.9c4.4 3.1 10 4.6 14.4 3.6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
        />
    </svg>
)

const UnitedStatesFlag = () => (
    <svg viewBox="0 0 60 42" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <rect width="60" height="42" fill="#FFFFFF" />
        {[0, 2, 4, 6, 8, 10, 12].map((stripe) => (
            <rect
                key={stripe}
                y={(stripe * 42) / 13}
                width="60"
                height={42 / 13}
                fill="#B22234"
            />
        ))}
        <rect width="24" height={(42 / 13) * 7} fill="#3C3B6E" />
        {Array.from({ length: 15 }, (_, star) => (
            <circle
                key={star}
                cx={2.7 + (star % 5) * 4.6}
                cy={2.9 + Math.floor(star / 5) * 5.6}
                r="0.85"
                fill="#FFFFFF"
            />
        ))}
    </svg>
)

const options = [
    { value: "pt", label: "Português", Flag: BrazilFlag },
    { value: "en", label: "English", Flag: UnitedStatesFlag },
] as const

export const LanguageSwitcher = () => {
    const { language, setLanguage, t } = useLanguage()

    return (
        <Group role="group" aria-label={t.languageGroup}>
            {options.map(({ value, label, Flag }) => (
                <FlagButton
                    key={value}
                    type="button"
                    onClick={() => setLanguage(value)}
                    aria-label={label}
                    aria-pressed={language === value}
                    title={label}
                >
                    <Flag />
                </FlagButton>
            ))}
        </Group>
    )
}
