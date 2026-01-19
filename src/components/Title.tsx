interface TitleProps {
    text: string;
}

export const Title = ({ text }: TitleProps) => {
    return (
        <h1 className="text-4xl font-mono font-bold text-white mb-8">
            {text}
        </h1>
    )
}