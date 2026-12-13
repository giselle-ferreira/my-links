import { useEffect, useState } from "react"
import { Moon, Sun } from "phosphor-react"
import { Button } from "./style"

type Theme = "light" | "dark"

const getInitialTheme = (): Theme =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light"

export const ThemeToggle = () => {
    const [theme, setTheme] = useState<Theme>(getInitialTheme)

    useEffect(() => {
        document.documentElement.dataset.theme = theme
        localStorage.setItem("theme", theme)

        const themeColor = document.querySelector('meta[name="theme-color"]')
        themeColor?.setAttribute("content", theme === "dark" ? "#0B0B10" : "#F2EFF7")
    }, [theme])

    const nextTheme = theme === "dark" ? "light" : "dark"
    const label = `Ativar tema ${nextTheme === "dark" ? "escuro" : "claro"}`

    return (
        <Button
            type="button"
            onClick={() => setTheme(nextTheme)}
            aria-label={label}
            title={label}
        >
            {theme === "dark"
                ? <Sun size={18} weight="bold" aria-hidden="true" />
                : <Moon size={18} weight="bold" aria-hidden="true" />
            }
        </Button>
    )
}
