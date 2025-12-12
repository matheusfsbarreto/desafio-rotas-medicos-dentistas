import S from "./sejaVoluntario.module.scss"

export default function SejaVoluntario() {
  return (
    <main>
      <section className={S.voluntario}>
              <h2>Seja Voluntário</h2>
              <p className={S.voluntario_text}>Junte-se a nós e faça a diferença na vida de pessoas que precisam</p>

              <div className={S.voluntario_cards}>
                <article className={S.voluntario_card}>
                  <h3>Impacto Direto</h3>
                  <p>Sua dedicação salva vidas e transforma comunidades</p>
                </article>

                <article className={S.voluntario_card}>
                  <h3>Crescimento Pessoal</h3>
                  <p>Desenvolva habilidades e cresça profissionalmente</p>
                </article>

                <article className={S.voluntario_card}>
                  <h3>Comunidade</h3>
                  <p>Faça parte de uma rede de profissionais comprometidos</p>
                </article>
              </div>
            </section>

      <section className={S.formSection}>
        <div className={S.formBox}>
          <h2>Inscrição para Voluntários</h2>

          <form>
            <div className={S.groupTitle}>Dados Pessoais</div>

            <div className={S.row}>
              <input type="text" placeholder="Seu Nome *" required />
              <input type="email" placeholder="Seu Email *" required />
            </div>

            <div className={S.row}>
              <input type="text" placeholder="Seu Telefone *" required />
            </div>

            <div className={S.groupTitle}>Mensagem Adicional</div>

            <textarea
              placeholder="Conte-nos porquê você quer ser voluntário..."
              rows={5}
            ></textarea>

            <p className={S.info}>
              Entraremos em contato para mais informações
            </p>

            <button type="submit" className={S.submitBtn}>
              Enviar Inscrição
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}