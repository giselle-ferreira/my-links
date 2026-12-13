import { Backdrop, Container } from './style'
import { ThemeToggle } from '../ThemeToggle/ThemeToggle'
import profilePicture from '/media/profile-picture.jpg'

export const Header = () => {
  return (
    <Container>
      <Backdrop aria-hidden="true" />
      <ThemeToggle />

      <section> 
        <h1>Giselle Ferreira</h1>
      </section>
      
      <img
        src={profilePicture}
        alt="Foto de perfil de Giselle Ferreira"
        width="85"
        height="85"
        decoding="async"
      />
    </Container>
  )
}
