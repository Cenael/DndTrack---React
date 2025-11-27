interface UpdateItem {
    id: string;
    title: string;
    content: string;
}

interface UpdateFeedProps {
    updates: UpdateItem[];
}

export default function UpdateFeed({ updates }: UpdateFeedProps) {
    return (
        <div className="space-y-4">
            {updates.map(update => (
                <div key={update.id} className="border p-4 rounded shadow">
                    <h3 className="text-lg font-semibold mb-2">{update.title}</h3>
                    <p>{update.content}</p>
                </div>
            ))}
        </div>
    );
}