import CharacterCard from "../components/CharacterCard";
import UpdateFeed from "../components/UpdateFeed";

export default function CampaignPage() {
  // Mock temporaneo
  const characters = [
    { id: "1", name: "Aragorn", characterClass: "Guerriero", race: "Umano" },
    { id: "2", name: "Legolas", characterClass: "Arciere", race: "Elfo" }
  ];

  const updates = [
    { id: "u1", title: "Nuova sessione!", content: "La sessione inizierà alle 21:00.", created: "2025-11-25" },
    { id: "u2", title: "Loot trovato", content: "Il party ha trovato un oggetto raro.", created: "2025-11-20" }
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Nome della Campagna</h1>

      {/* Feed aggiornamenti */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Aggiornamenti</h2>
        <UpdateFeed updates={updates} />
      </section>

      {/* Lista personaggi */}
      <section>
        <h2 className="text-2xl font-semibold mb-2">Personaggi</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {characters.map(c => (
            <CharacterCard
              key={c.id}
              name={c.name}
              race={c.race}
              classType={c.characterClass}
              level={5} // Livello mock
            />
          ))}
        </div>
      </section>
    </div>
  );
}
