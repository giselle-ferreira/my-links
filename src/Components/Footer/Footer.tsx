import { Container } from './style'
import heart from '/media/heart.svg'

export const Footer = () => {
  return (
    <Container>
      Made with <img src={heart} alt="" aria-hidden="true" width="17" height="17" /> by <a href="https://www.linkedin.com/in/giselleferreiras" target='_blank' rel="noopener noreferrer">Giselle Ferreira</a>
    </Container>
  )
}
