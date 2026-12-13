import { createContext, useContext, useEffect, useState } from "react"
import type { ReactNode } from "react"
import { translations } from "./translations"
import type { Language } from "./translations"

type LanguageContextValue = {
    language: Language
    setLanguage: (language: Language) => void
    t: typeof translations["pt"]
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const getInitialLanguage = (): Language => {
    const saved = localStorage.getItem("language")
    return saved === "en" || saved === "pt" ? saved : "pt"
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguage] = useState<Language>(getInitialLanguage)
    const t = translations[language]

    useEffect(() => {
        localStorage.setItem("language", language)
        document.documentElement.lang = language === "pt" ? "pt-BR" : "en"
        document.title = t.title

        document
            .querySelector('meta[name="description"]')
            ?.setAttribute("content", t.metaDescription)
    }, [language, t])

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    )
}

export const useLanguage = () => {
    const context = useContext(LanguageContext)

    if (!context) {
        throw new Error("useLanguage must be used within a LanguageProvider")
    }

    return context
}
