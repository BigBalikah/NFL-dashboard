import { useEffect, useState } from "react";

export default function App() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTeams() {
      try {
        const res = await fetch(
          "https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams"
        );
        const data = await res.json();
        setTeams(data.sports[0].leagues[0].teams);
      } catch (err) {
        console.error("Error fetching ESPN data", err);
      } finally {
        setLoading(false);
      }
    }
    fetchTeams();
  }, []);

  if (loading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading NFL data...</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>NFL Teams (Live from ESPN)</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px", marginTop: "20px" }}>
        {teams.map((team) => (
          <div key={team.team.id} style={{ background: "#f4f4f4", padding: "10px", borderRadius: "10px", textAlign: "center" }}>
            <h2>{team.team.displayName}</h2>
            <p>Abbreviation: {team.team.abbreviation}</p>
            <img src={team.team.logos[0].href} alt={team.team.displayName} style={{ height: "50px", marginTop: "10px" }} />
          </div>
        ))}
      </div>
    </div>
  );
}
