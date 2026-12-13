import { useLanguage } from "../../i18n/LanguageContext"
import { Button } from "./style"

export const LanguageSwitcher = () => {
    const { language, setLanguage } = useLanguage()

    const nextLanguage = language === "pt" ? "en" : "pt"
    const label = language === "pt" ? "Switch to English" : "Mudar para Português"

    return (
        <Button
            type="button"
            onClick={() => setLanguage(nextLanguage)}
            aria-label={label}
            title={label}
        >
            <span>{language.toUpperCase()}</span>
        </Button>
    )
}
