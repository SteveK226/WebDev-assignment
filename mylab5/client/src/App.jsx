import { useEffect, useState } from "react";


function App() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/events");
        if (!res.ok) {
          throw new Error(`Server answered ${res.status}.`);
        }
        setEvents(await res.json());
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);


    return (
    <main>
      <h1>Campus Events</h1>


      {loading && <p>Loading events…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && events.length === 0 && <p>No events yet.</p>}


      <ul className="events">
        {events.map((event) => (
          <li key={event.id}>
            <span>
              <strong>{event.title}</strong>
              <br />
              <small>{event.date} · {event.place}</small>
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}


export default App;