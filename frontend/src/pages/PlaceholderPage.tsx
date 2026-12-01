interface PlaceholderPageProps {
    title: string;
    description: string;
}

export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
    return (
        <div className="page-placeholder">
            <div className="page-placeholder-icon">⚾</div>
            <h1>{title}</h1>
            <p>{description}</p>
            <span>Coming Soon</span>
        </div>
    );
}