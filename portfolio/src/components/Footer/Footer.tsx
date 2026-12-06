import React, { FC } from "react";
import styles from "./Footer.module.css";

const Footer: FC = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.socialMedia} id="contato">
                <h1 className={styles.title}>Contato</h1>
                    <div className={styles.items}>
                        <a
                            target="_blank" rel="noopener noreferrer"
                            href="https://github.com/VitorSerpa?tab=overview&from=2025-05-01&to=2025-05-10"
                        >
                            <img src="/svg/github.svg" alt="" />
                        </a>
                        <a
                            target="_blank" rel="noopener noreferrer"
                            href="https://github.com/VitorSerpa?tab=overview&from=2025-05-01&to=2025-05-10"
                        >
                            Github
                        </a>
                        <a
                            target="_blank" rel="noopener noreferrer"
                            href="https://github.com/VitorSerpa?tab=overview&from=2025-05-01&to=2025-05-10"
                        >
                            <p className={styles.p}>VitorSerpa</p>
                        </a>
                    </div>
                    <div className={styles.items}>
                        <a href="https://wa.me/12981312111" target="_blank" rel="noopener noreferrer">
                            <img src="/svg/whatsapp.svg" alt="" />
                        </a>
                        <a href="https://wa.me/12981312111" target="_blank" rel="noopener noreferrer">
                            Whatsapp
                        </a>
                        <a href="https://wa.me/12981312111" target="_blank" rel="noopener noreferrer">
                            <p className={styles.p}>12981312111</p>
                        </a>
                    </div>
                    <div className={styles.items}>
                        <a href="https://www.linkedin.com/in/vitor-serpa-925b46322/" target="_blank" rel="noopener noreferrer">
                            <img src="/svg/linkedin.svg" alt="" />
                        </a>
                        <a href="https://www.linkedin.com/in/vitor-serpa-925b46322/" target="_blank" rel="noopener noreferrer">
                            Linkedin
                        </a>
                        <a href="https://www.linkedin.com/in/vitor-serpa-925b46322/" target="_blank" rel="noopener noreferrer">
                            <p className={styles.p}>Vitor Serpa</p>
                        </a>
                    </div>
                    <div className={styles.items}>
                        <a href="mailto:vitorserpa123@gmail.com" target="_blank" rel="noopener noreferrer">
                            <img src="/svg/gmail.svg" alt="" />
                        </a>
                        <a href="mailto:vitorserpa123@gmail.com" target="_blank" rel="noopener noreferrer">
                            Gmail
                        </a>
                        <a href="mailto:vitorserpa123@gmail.com" target="_blank" rel="noopener noreferrer">
                            <p className={styles.p}>vitorserpa123@gmail.com</p>
                        </a>
                    </div>
                </div>
        </footer>
    );
};

export default Footer;
