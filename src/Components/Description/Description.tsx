import { MapPin } from "phosphor-react"
import { Container } from './style'

export const Description = () => {
  return (
    <Container>
      <section>
        <span><MapPin size={14} aria-hidden="true" /> São Paulo/SP - Brasil</span>
        <span>Engenheira de Software</span>
      </section>

      <div>
        <span>Engenheira de Software com mais de 4 anos de experiência no desenvolvimento de sistemas backend escaláveis, confiáveis e seguros. Com forte atuação em Java e Spring Boot, participo de todo o ciclo de vida do produto — da concepção e arquitetura até o deploy em produção e gestão de infraestrutura em nuvem (AWS, Terraform, CI/CD).</span>
        <span>Atuo também como ponto focal em segurança da informação e mitigação de vulnerabilidades, aplicando boas práticas de arquitetura cloud voltadas para performance e otimização de custos, além de criar automações e agentes de IA para tornar os fluxos diários de engenharia mais eficientes.</span>
      </div>
    </Container>
  )
}
