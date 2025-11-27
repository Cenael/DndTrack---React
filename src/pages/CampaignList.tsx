import { useEffect, useState } from "react";
import { api } from "../api/axios";

interface Campaign { 

    id: string;
    attributes: { 
        name: string;
        description: string;
    };
}

export default function CampaignList() { 
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    // const [error, setError] = useState<string | null>(null);

   
  useEffect(() => {
    api.get("/node/campaign")
      .then(res => {
        setCampaigns(res.data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Errore nel fetch:", err);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Campagne</h1>
      <ul className="space-y-3">
        {campaigns.map(c => (
          <li key={c.id} className="p-4 bg-gray-100 rounded shadow">
            {c.attributes.name}
            <p>{c.attributes.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}