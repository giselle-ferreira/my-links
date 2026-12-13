import { useLanguage } from '../../i18n/LanguageContext'
import { Container, LinkBox } from "./style"
import data from '../../data/links.json'

export const LinksContainer = () => {
  const { t } = useLanguage()

  return (
      <Container>
      {data.map((element) => {
          const label = element.social === 'cv' ? t.cvLabel : element.description

          return(
              <LinkBox
                href={element.link}
                target="_blank"
                rel="noopener noreferrer"
                key={element.link}
                >
                <img
                src={element.img}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                />
                <span>{label}</span>
              </LinkBox>        
          )
      })}
      </Container>
  )
}
