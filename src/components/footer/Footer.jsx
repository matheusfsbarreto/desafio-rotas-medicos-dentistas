import f from "../footer/footer.module.scss"
import Logo from "../../assets/logo.png";
import Email from "../../assets/carta.png"
import Telefone from "../../assets/telefone.png"
import Localizacao from "../../assets/localizacao.png"

export default function Footer() {
  return (
    <footer className={f.footer}>
      <div className={f.footerContainer}>
        <section className={f.footerTop}>
          <article className={f.logoFooter}>
            <div>
              <img src={Logo} alt="Logo" />
              <h2>Médicos & Dentistas</h2>
            </div>
            <p>Saúde e cuidado sem barreiras para toda comunidade.</p>
          </article>
          
          <article className={f.contact}>
            <h2>Contato</h2>
            <article>
              <div>
                <img src={Email} alt="" />
                <p>contato@medico-dentista.org</p>
              </div>
              <div>
                <img src={Telefone} alt="" />
                <p>(11) 3000-0000</p>
              </div>
              <div>
                <img src={Localizacao} alt="" />
                <p>São Paulo, SP</p>
              </div>
            </article>
          </article>
          
          <article className={f.socialMedia}>
            <h2>Redes Sociais</h2>
            <div>
              <p>Facebook</p>
              <p>Instagram</p>
              <p>Twitter</p>
            </div>
          </article>
        </section>

        <section className={f.footerBottom}>
          <hr />
          <p>© 2025 Médicos e Dentistas pela Comunidade. Todos os direitos reservados.</p>
        </section>
      </div>
    </footer>
  );
}