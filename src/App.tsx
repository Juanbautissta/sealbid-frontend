import { useState } from "react";

type Bid = {
  user: string;
  hash: string;
  revealedBid?: string;
  revealedSalt?: string;
};

function hashBid(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return hash.toString();
}

function App() {
  const [phase, setPhase] = useState<"commit" | "reveal">("commit");
  const [user, setUser] = useState("");
  const [bid, setBid] = useState("");
  const [bids, setBids] = useState<Bid[]>([]);
  const [revealUser, setRevealUser] = useState("");
  const [revealBid, setRevealBid] = useState("");

  const [salt, setSalt] = useState("");
  const [revealSalt, setRevealSalt] = useState("");

  const resetCommitForm = () => {
    setUser("");
    setBid("");
    setSalt("");
  };

  const resetRevealForm = () => {
    setRevealUser("");
    setRevealBid("");
    setRevealSalt("");
  };

  const changePhase = (nextPhase: "commit" | "reveal") => {
    resetCommitForm();
    resetRevealForm();
    setPhase(nextPhase);
  };

  const submitBid = () => {
  if (phase !== "commit") {
    alert("La fase de envío ya terminó");
    return;
  }

  if (!user || !bid) return;

  const hash = hashBid(bid + salt);

  setBids([...bids, { user, hash }]);
  resetCommitForm();
};

  const reveal = () => {
  if (phase !== "reveal") {
    alert("Aún no se puede revelar");
    return;
  }

  const hash = hashBid(revealBid + revealSalt);

  const updated = bids.map((b) => {
    if (b.user === revealUser && b.hash === hash) {
      return { ...b, revealedBid: revealBid, revealedSalt: revealSalt };
    }
    return b;
  });

  setBids(updated);
  resetRevealForm();
};

  return (
    
    <div style={{ padding: "40px", color: "white" }}>
      <h3>Fase actual: {phase}</h3>

<button onClick={() => changePhase("reveal")}>
  Pasar a fase de revelación
</button>

<button onClick={() => changePhase("commit")}>
  Volver a fase de envío
</button>

<br /><br />
      <h1>SealBid MVP - Commit/Reveal</h1>

      <h3>Enviar oferta (commit)</h3>

      <input
        type="text"
        placeholder="Usuario"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Oferta secreta"
        value={bid}
        onChange={(e) => setBid(e.target.value)}
      />

      <br /><br />
      <input
  type="text"
  placeholder="Secreto (salt)"
  value={salt}
  onChange={(e) => setSalt(e.target.value)}
/>

      <button onClick={submitBid}>Enviar oferta</button>

      <hr />

      <h3>Revelar oferta</h3>

      <input
        type="text"
        placeholder="Usuario"
        value={revealUser}
        onChange={(e) => setRevealUser(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Oferta original"
        value={revealBid}
        onChange={(e) => setRevealBid(e.target.value)}
      />

      <br /><br />

<input
  type="text"
  placeholder="Secreto original"
  value={revealSalt}
  onChange={(e) => setRevealSalt(e.target.value)}
/>

      <button onClick={reveal}>Revelar</button>

      <hr />

      <h3>Estado</h3>

      <ul>
  {bids.map((b, i) => (
    <li key={i}>
      <strong>{b.user}</strong> —{" "}
      {b.revealedBid
        ? `${b.revealedBid} (salt: ${b.revealedSalt})`
        : "Oculto"} — hash: {b.hash}
    </li>
  ))}
</ul>
    </div>
  );
}

export default App;
