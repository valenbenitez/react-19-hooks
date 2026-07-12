type ComponentHeaderProp = {
    title: string;
}

export default function ComponentHeader({ title }: ComponentHeaderProp) {
    return (
        <header className="demo-page__header">
            <h1>{title}</h1>
        </header>
    )
}