import { useLanguage } from '../../i18n/LanguageContext'
import { Container, LinkBox } from "./style"
import data from '../../data/links.json'

export const LinksContainer = () => {
  const { t } = useLanguage()

  return (
      <Container>
      {data.map((element) => {
          const isCv = element.social === 'cv'
          const label = isCv ? t.cvLabel : element.description
          const href = isCv ? t.cvLink : element.link

          return(
              <LinkBox
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                key={element.social}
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
