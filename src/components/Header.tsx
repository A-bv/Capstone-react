import '../styles/header.css';

interface HeaderProps {
    title: string;
    subtitle: string;
    description: string;
    imageSrc: string;
    imageAlt: string;
}

function Header({ title, subtitle, description, imageSrc, imageAlt }: HeaderProps) {
    return (
        <header className="header">
            <div className="header-left">
                <div className="header-text">
                    {/* tabIndex -1 lets the page-change handler move focus here
                        (not in the tab order). */}
                    <h1 tabIndex={-1}>{title}</h1>
                    <h2>{subtitle}</h2>
                    <p>{description}</p>
                </div>
            </div>
            <div className="header-right">
                <div className="header-image">
                    <img src={imageSrc} alt={imageAlt} className="header-img" />
                </div>
            </div>
        </header>
    );
}

export default Header;
