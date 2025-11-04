export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <nav className="footer-nav">
                <a href="/choose">Home</a>
                <a href="/information">Information</a>
                <a href="/pricing">Pricing</a>
                <a href="/about">About</a>
            </nav>

            <div className="footer-divider" />

            <p className="footer-text">
                © {year} Freddy's DnD. Non of the rights reserved.
            </p>
        </footer>
    );
}