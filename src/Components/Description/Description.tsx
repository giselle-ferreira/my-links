import { MapPin } from "phosphor-react"
import { useLanguage } from "../../i18n/LanguageContext"
import { Container } from './style'

export const Description = () => {
  const { t } = useLanguage()

  return (
    <Container>
      <section>
        <span><MapPin size={14} aria-hidden="true" /> {t.location}</span>
        <span>{t.role}</span>
      </section>

      <div>
        {t.description.map((paragraph) => (
          <span key={paragraph}>{paragraph}</span>
        ))}
      </div>
    </Container>
  )
}
