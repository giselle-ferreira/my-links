import { useLanguage } from '../../i18n/LanguageContext'
import { Container } from './style'
import heart from '/media/heart.svg'

export const Footer = () => {
  const { t } = useLanguage()

  return (
    <Container>
      {t.footerPrefix} <img src={heart} alt="" aria-hidden="true" width="17" height="17" /> {t.footerBy} <a href="https://www.linkedin.com/in/giselleferreiras" target='_blank' rel="noopener noreferrer">Giselle Ferreira</a>
    </Container>
  )
}
