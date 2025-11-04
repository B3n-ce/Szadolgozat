import { useEffect, useMemo, useState } from "react";
import funFacts from "./funFacts";

export default function About() {
    const FACTS = useMemo(() => (Array.isArray(funFacts) && funFacts.length > 0 ? funFacts : [
        "There are no funs, nor facts available."
    ]), []);

    const [idx, setIdx] = useState(0);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

        const interval = setInterval(() => {
            if (!reduceMotion) {
                setVisible(false);
                setTimeout(() => {
                    setIdx(prev => (prev + 1) % FACTS.length);
                    setVisible(true);
                }, 300);
            } else {
                setIdx(prev => (prev + 1) % FACTS.length);
            }
        }, 15_000);

        return () => clearInterval(interval);
    }, [FACTS.length]);

    return (
        <div>
            <section className="about">
                <h3>ABOUT US</h3>
                <p>Welcome adventurer!</p>
                <p>
                    This web application was created as part of our thesis project, combining our passion for web development and tabletop role-playing games—especially Dungeons & Dragons.
                </p>
                <p>
                    Our goal is to make it easier for players and Dungeon Masters to manage their campaigns, characters, and game sessions in a modern, user-friendly environment.
                </p>
                <p>
                    Whether you're a seasoned veteran of the Forgotten Realms or just rolling your first D20, we hope this platform will enhance your adventures, bring your stories to life, and support your journeys across fantastic worlds.
                </p>
                <p>
                    Built with ❤️ and a bit of magic (and a lot of coffee), this project reflects our belief in the power of storytelling, collaboration, and technology.
                </p>
                <p>May your rolls be high and your stories epic!</p>
            </section>

            <section className="fun-fact">
                <h3>FUN FACT</h3>
                <p className={`fun-fact-text ${visible ? "fade-in" : "fade-out"}`}>
                    {FACTS[idx]}
                </p>
            </section>
        </div>
    );
}