import { FC } from "react";
import styles from "./CargasSP.module.css";
import { useNavigate } from "react-router-dom";

const icons = ["typescript", "react", "node"];

const DataPanic: FC = () => {
    const navigate = useNavigate();

    const handleClickIcon = (icon: string) => {
        navigate("/techs", { state: icon });
    };

    return (
        <main className={styles.main}>
            <section className={styles.videoSection}>
                <div className={styles.videoWrapper}>
                    <div className={styles.videoHoverDescription}>
                        <div className={styles.info}>
                            {icons.map((element, index) => (
                                <div className={styles.svgWrapper} key={index}>
                                    <button className={styles.buttonSvg} onClick={() => handleClickIcon(element)}>
                                        <img src={`/svg/${element}.svg`} alt={element} className={styles.svg} />
                                    </button>
                                    <span className={styles.tooltipText}>{element.toUpperCase()}</span>
                                </div>
                            ))}
                            <a
                                href="https://github.com/Kernel-Panic-FatecSjc/KP-4DSM-API"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.seeMore}
                            >
                                Ver no GitHub
                            </a>
                        </div>
                    </div>
                    <div>
                        <h1>Data Panic: Sistema de Monitoramento e Alertas de Desastres Naturais</h1>
                        <p>
                            Plataforma desenvolvida pela equipe <b>Kernel Panic</b> no 4º semestre de Desenvolvimento de
                            Software Multiplataforma da <b>FATEC São José dos Campos</b>, em parceria com a{" "}
                            <b>Tecsus</b>, para apoiar as <b>Defesas Civis municipais</b> no monitoramento e na
                            prevenção de enchentes, deslizamentos e outros eventos extremos.
                            <br />
                            <br />
                            O sistema centraliza dados de <b>estações meteorológicas e sensores</b>, recebe e valida a
                            telemetria enviada por dataloggers via <b>MQTT</b> e exibe tudo em um{" "}
                            <b>dashboard interativo</b> com filtros e indicadores estatísticos. Também permite configurar{" "}
                            <b>alertas de risco</b> com limites personalizados, notificados em tempo real.
                            <br />
                            <br />
                            Inclui ainda gestão de usuários e níveis de acesso, <b>trilha de auditoria</b>, cadastro de{" "}
                            <b>licitações, contratos e órgãos públicos</b>, dados abertos por API (e-PING) e{" "}
                            <b>relatórios</b> de histórico climático, incidentes e análises comparativas.
                        </p>
                    </div>

                    <img
                        className={styles.video}
                        src="/images/normalImages/dataPanic.png"
                        alt="Tela de cadastro de órgãos públicos do Data Panic"
                    />
                </div>
            </section>

            <section className={styles.description}>
                <aside className={styles.metodology}>
                    <h1 className={styles.metodologyTitle}>Metodologia:</h1>
                    <p>
                        O projeto foi desenvolvido com a metodologia ágil <b>SCRUM</b>, organizado em sprints com
                        backlog de produto gerenciado no <b>Jira</b>. O front-end foi construído com <b>Next.js</b>,{" "}
                        <b>React</b>, <b>TypeScript</b> e <b>Tailwind CSS</b>. O back-end utiliza <b>NestJS</b> sobre{" "}
                        <b>Node.js</b>, expondo APIs REST e processando a ingestão de telemetria, com o{" "}
                        <b>Prisma</b> como ORM. Os dados são armazenados em <b>PostgreSQL</b> com <b>PostGIS</b>{" "}
                        para recursos geográficos. As estações publicam leituras em um broker <b>MQTT</b> (Eclipse
                        Mosquitto), e os alertas chegam à interface em tempo real via <b>Socket.IO</b>. O ambiente
                        local é orquestrado com <b>Docker Compose</b>, e a qualidade é garantida por testes com{" "}
                        <b>Jest</b>, <b>Vitest</b> e <b>Playwright</b>, executados em uma pipeline de CI no{" "}
                        <b>GitHub Actions</b>.
                    </p>
                </aside>
                <div className={styles.projectDescription}>
                    <h1>Participação:</h1>
                    <p>
                        Atuei como <b>desenvolvedor</b>, com foco em <b>testes de integração</b> e na{" "}
                        <b>pipeline de CI/CD</b>. Configurei a pipeline no GitHub Actions com verificação de build,
                        lint e typecheck do front-end e do back-end, validação do padrão de commits, proteção contra
                        edição de migrations e execução apenas dos jobs afetados por cada alteração. Integrei a
                        pipeline ao <b>Jira</b> para concluir tarefas automaticamente quando o pull request é aprovado
                        e adicionei os testes do front-end ao CI. No desenvolvimento, implementei a{" "}
                        <b>geração de relatórios em PDF e CSV</b> do histórico climático, com gráficos e registro na
                        trilha de auditoria, a validação de <b>CNPJ alfanumérico</b> e os testes da tela de órgãos
                        públicos, além de correções nas telas de usuários e de logs de alertas.
                    </p>
                </div>
            </section>
        </main>
    );
};

export default DataPanic;
