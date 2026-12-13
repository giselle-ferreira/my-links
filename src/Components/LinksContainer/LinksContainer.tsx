import { Container, LinkBox } from "./style"
import data from '../../data/links.json'

export const LinksContainer = () => {
  return (
      <Container>
      {data.map((element) => {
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
                <span>{element.description}</span>
              </LinkBox>        
          )
      })}
      </Container>
  )
}
