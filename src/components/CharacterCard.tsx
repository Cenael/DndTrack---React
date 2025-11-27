interface CharacterCardProps {
    name: string;
    classType: string;
    level: number;
    race: string;
    onClick?: () => void;
}

export default function CharacterCard({ name, classType, level, race, onClick }: CharacterCardProps) {
    return (
        <div 
            className="border rounded-lg p-4 shadow hover:shadow-lg transition-shadow cursor-pointer"
            onClick={onClick}
        >
            <h2 className="text-xl font-bold mb-2">{name}</h2>
            <p className="mb-1"><strong>Class:</strong> {classType}</p>
            <p className="mb-1"><strong>Level:</strong> {level}</p>
            <p className="mb-1"><strong>Race:</strong> {race}</p>
        </div>
    );
}