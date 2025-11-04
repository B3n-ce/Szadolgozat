import { useMemo, useState } from "react";

export default function Main({ initialMaps }) {
    const [maps, setMaps] = useState(
        () => initialMaps ?? window.__INITIAL_DATA__?.maps ?? []
    );
    const [busyId, setBusyId] = useState(null);
    const [limitMsg, setLimitMsg] = useState("");

    const MAX_CAMPAIGNS = 5;

    const csrf = useMemo(() => {
        const token = document
            .querySelector('meta[name="_csrf"]')
            ?.getAttribute("content");
        const header = document
            .querySelector('meta[name="_csrf_header"]')
            ?.getAttribute("content");
        return token && header ? { header, token } : null;
    }, []);

    async function handleDelete(id) {
        try {
            setBusyId(id);
            const params = new URLSearchParams();
            params.set("id", id);

            const headers = { "Content-Type": "application/x-www-form-urlencoded" };
            if (csrf) headers[csrf.header] = csrf.token;

            const res = await fetch("/map_delete", {
                method: "POST",
                headers,
                body: params.toString(),
                credentials: "same-origin",
            });

            if (!res.ok) {
                const txt = await res.text().catch(() => "");
                throw new Error(`Delete failed (${res.status}): ${txt}`);
            }

            setMaps((prev) => prev.filter((m) => String(m.id) !== String(id)));
        } catch (err) {
            console.error(err);
            alert("Failed to delete. Check console for more information!");
        } finally {
            setBusyId(null);
        }
    }

    function handleCreateClick(e) {
        if (maps.length >= MAX_CAMPAIGNS) {
            e.preventDefault();
            setLimitMsg(
                "You’ve reached the free campaign limit (5). Upgrade to Premium to create more!"
            );
            window.clearTimeout(handleCreateClick._t);
            handleCreateClick._t = window.setTimeout(() => setLimitMsg(""), 4000);
        }
    }

    return (
        <div className="main-container">
            <div className="campaigns-header">
                <h1 className="campaigns-title">Campaigns</h1>
                <a href="/room" className="enter-room-btn">
                    Enter Room
                </a>
            </div>

            <div className="room-grid">
                {maps.map((map) => (
                    <div key={map.id} className="room-card existing-room">
                        <p className="room-name">{map.map_name}</p>
                        <button
                            className="delete-button"
                            onClick={() => handleDelete(map.id)}
                            disabled={busyId === map.id}
                        >
                            {busyId === map.id ? "Deleting..." : "Delete"}
                        </button>
                    </div>
                ))}

                <a
                    href="/room"
                    className="room-card create-room"
                    onClick={handleCreateClick}
                    aria-label="Create campaign"
                >
                    <span className="plus-sign">+</span>
                </a>
            </div>

            {limitMsg && (
                <div className="limit-toast" role="status" aria-live="polite">
                    {limitMsg}
                </div>
            )}
        </div>
    );
}