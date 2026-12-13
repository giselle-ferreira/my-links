export type Language = "pt" | "en"

type Translation = {
    title: string
    metaDescription: string
    role: string
    location: string
    description: string[]
    footerPrefix: string
    footerBy: string
    themeToDark: string
    themeToLight: string
    languageGroup: string
    cvLabel: string
    cvLink: string
}

export const translations: Record<Language, Translation> = {
    pt: {
        title: "Giselle Ferreira | Engenheira de Software",
        metaDescription: "Links de Giselle Ferreira, engenheira de software com mais de 4 anos de experiência em backend Java, Spring Boot e AWS. Acesse LinkedIn, GitHub, dev.to, DIO e currículo.",
        role: "Engenheira de Software",
        location: "São Paulo/SP - Brasil",
        description: [
            "Engenheira de Software com mais de 4 anos de experiência no desenvolvimento de sistemas backend escaláveis, confiáveis e seguros. Com forte atuação em Java e Spring Boot, participo de todo o ciclo de vida do produto — da concepção e arquitetura até o deploy em produção e gestão de infraestrutura em nuvem (AWS, Terraform, CI/CD).",
            "Atuo também como ponto focal em segurança da informação e mitigação de vulnerabilidades, aplicando boas práticas de arquitetura cloud voltadas para performance e otimização de custos, além de criar automações e agentes de IA para tornar os fluxos diários de engenharia mais eficientes."
        ],
        footerPrefix: "Feito com",
        footerBy: "por",
        themeToDark: "Ativar tema escuro",
        themeToLight: "Ativar tema claro",
        languageGroup: "Idioma",
        cvLabel: "CV",
        cvLink: "https://drive.google.com/file/d/1IfgE49VHwxisZLULG9Kb9_47ll9NIH1Q/view?usp=sharing"
    },
    en: {
        title: "Giselle Ferreira | Software Engineer",
        metaDescription: "Links for Giselle Ferreira, a software engineer with over 4 years of experience in Java, Spring Boot and AWS backend development. Connect on LinkedIn, GitHub, dev.to and DIO, or download her resume.",
        role: "Software Engineer",
        location: "São Paulo, Brazil",
        description: [
            "Software Engineer with over 4 years of experience developing scalable, reliable, and secure backend systems. With strong expertise in Java and Spring Boot, I work across the entire product lifecycle — from conception and architecture to production deployment and cloud infrastructure management (AWS, Terraform, CI/CD).",
            "I also serve as a focal point for information security and vulnerability remediation, applying cloud architecture best practices focused on performance and cost optimization, as well as building automations and AI agents to make daily engineering workflows more efficient."
        ],
        footerPrefix: "Made with",
        footerBy: "by",
        themeToDark: "Switch to dark theme",
        themeToLight: "Switch to light theme",
        languageGroup: "Language",
        cvLabel: "Resume",
        cvLink: "https://drive.google.com/file/d/1AUZ_s5SHfBLwp2Ml7mxSz09e58UiZ8W4/view?usp=sharing"
    }
}
