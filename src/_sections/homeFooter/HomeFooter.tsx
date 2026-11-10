
import styles from '@cssmodules/HomeFooter.module.css';

export default function HomeFooter( { } ) {
    return(
        <footer className={ `d-flex ai-center fd-column ${ styles.footer }` }>
            <p className={ `fw-400` }>© 2026 by Jorge Azuara <span>robtz</span> | Made with Next.js & TypeScript</p>
        </footer>

    );
}
