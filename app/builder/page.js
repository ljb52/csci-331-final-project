"use client";

import { useState } from "react";
import styles from "./builder.module.css";
import parts from "./parts.json";

export default function Builder() {
    const [category, setCategory] = useState("Frame");
    const [frame, setFrame] = useState(null);
    const [seatpost, setSeatpost] = useState(null);
    const [fork, setFork] = useState(null);
    const [handlebar, setHandlebar] = useState(null);
    const [stem, setStem] = useState(null);
    const [grips, setGrips] = useState(null);
    const [saddle, setSaddle] = useState(null);
    const [frontTire, setFrontTire] = useState(null);
    const [rearTire, setRearTire] = useState(null);
    const [crankset, setCrankset] = useState(null);
    const [cassette, setCassette] = useState(null);
    const [chain, setChain] = useState(null);
    const [rearDerailleur, setRearDerailleur] = useState(null);
    const [shifter, setShifter] = useState(null);
    const [brakeRotor, setBrakeRotor] = useState(null);

    const otherPart = category === "Frame" ? seatpost : category === "Seatpost" ? frame : null;

    function getSelectedPart() {
        if (category === "Frame") return frame;
        if (category === "Seatpost") return seatpost;
        if (category === "Fork") return fork;
        if (category === "Handlebar") return handlebar;
        if (category === "Stem") return stem;
        if (category === "Grips") return grips;
        if (category === "Saddle") return saddle;
        if (category === "Front Tire") return frontTire;
        if (category === "Rear Tire") return rearTire;
        if (category === "Crankset") return crankset;
        if (category === "Cassette") return cassette;
        if (category === "Chain") return chain;
        if (category === "Rear Derailleur") return rearDerailleur;
        if (category === "Shifter") return shifter;
        if (category === "Brake Rotor") return brakeRotor;
        return null;
    }

    function selectPart(part) {
        if (category === "Frame") setFrame(part);
        if (category === "Seatpost") setSeatpost(part);
        if (category === "Fork") setFork(part);
        if (category === "Handlebar") setHandlebar(part);
        if (category === "Stem") setStem(part);
        if (category === "Grips") setGrips(part);
        if (category === "Saddle") setSaddle(part);
        if (category === "Front Tire") setFrontTire(part);
        if (category === "Rear Tire") setRearTire(part);
        if (category === "Crankset") setCrankset(part);
        if (category === "Cassette") setCassette(part);
        if (category === "Chain") setChain(part);
        if (category === "Rear Derailleur") setRearDerailleur(part);
        if (category === "Shifter") setShifter(part);
        if (category === "Brake Rotor") setBrakeRotor(part);
    }

    return (
        <main className={styles.container}>
            <h1>Build My Bike</h1>

            <div className={styles.builder}>
                <section className={styles.panel}>
                    <h2>My Build</h2>

                    <div className={styles.slots}>
                        <button
                            className={styles.slot}
                            aria-pressed={category === "Frame"}
                            onClick={() => setCategory("Frame")}
                        >
                            <strong>Frame</strong>
                            <span className={frame ? "" : styles.slotEmpty}>{frame ? frame.name : "Choose a frame"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Seatpost"}
                            onClick={() => setCategory("Seatpost")}
                        >
                            <strong>Seatpost</strong>
                            <span className={seatpost ? "" : styles.slotEmpty}>
                                {seatpost
                                    ? `${seatpost.name} · ${seatpost.diameter} mm`
                                    : "Choose a seatpost"}
                            </span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Fork"}
                            onClick={() => setCategory("Fork")}
                        >
                            <strong>Fork</strong>
                            <span className={fork ? "" : styles.slotEmpty}>{fork ? fork.name : "Choose a fork"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Handlebar"}
                            onClick={() => setCategory("Handlebar")}
                        >
                            <strong>Handlebar</strong>
                            <span className={handlebar ? "" : styles.slotEmpty}>{handlebar ? handlebar.name : "Choose a handlebar"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Stem"}
                            onClick={() => setCategory("Stem")}
                        >
                            <strong>Stem</strong>
                            <span className={stem ? "" : styles.slotEmpty}>{stem ? stem.name : "Choose a stem"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Grips"}
                            onClick={() => setCategory("Grips")}
                        >
                            <strong>Grips</strong>
                            <span className={grips ? "" : styles.slotEmpty}>{grips ? grips.name : "Choose grips"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Saddle"}
                            onClick={() => setCategory("Saddle")}
                        >
                            <strong>Saddle</strong>
                            <span className={saddle ? "" : styles.slotEmpty}>{saddle ? saddle.name : "Choose a saddle"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Front Tire"}
                            onClick={() => setCategory("Front Tire")}
                        >
                            <strong>Front Tire</strong>
                            <span className={frontTire ? "" : styles.slotEmpty}>{frontTire ? frontTire.name : "Choose a front tire"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Rear Tire"}
                            onClick={() => setCategory("Rear Tire")}
                        >
                            <strong>Rear Tire</strong>
                            <span className={rearTire ? "" : styles.slotEmpty}>{rearTire ? rearTire.name : "Choose a rear tire"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Crankset"}
                            onClick={() => setCategory("Crankset")}
                        >
                            <strong>Crankset</strong>
                            <span className={crankset ? "" : styles.slotEmpty}>{crankset ? crankset.name : "Choose a crankset"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Cassette"}
                            onClick={() => setCategory("Cassette")}
                        >
                            <strong>Cassette</strong>
                            <span className={cassette ? "" : styles.slotEmpty}>{cassette ? cassette.name : "Choose a cassette"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Chain"}
                            onClick={() => setCategory("Chain")}
                        >
                            <strong>Chain</strong>
                            <span className={chain ? "" : styles.slotEmpty}>{chain ? chain.name : "Choose a chain"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Rear Derailleur"}
                            onClick={() => setCategory("Rear Derailleur")}
                        >
                            <strong>Rear Derailleur</strong>
                            <span className={rearDerailleur ? "" : styles.slotEmpty}>{rearDerailleur ? rearDerailleur.name : "Choose a rear derailleur"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Shifter"}
                            onClick={() => setCategory("Shifter")}
                        >
                            <strong>Shifter</strong>
                            <span className={shifter ? "" : styles.slotEmpty}>{shifter ? shifter.name : "Choose a shifter"}</span>
                        </button>

                        <button
                            className={styles.slot}
                            aria-pressed={category === "Brake Rotor"}
                            onClick={() => setCategory("Brake Rotor")}
                        >
                            <strong>Brake Rotor</strong>
                            <span className={brakeRotor ? "" : styles.slotEmpty}>{brakeRotor ? brakeRotor.name : "Choose a brake rotor"}</span>
                        </button>
                    </div>

                    {frame && seatpost && (
                        <p className={frame.diameter === seatpost.diameter ? styles.statusOk : styles.statusWarn}>
                            {frame.diameter === seatpost.diameter
                                ? `Seatpost diameter matches (${frame.diameter} mm).`
                                : `Size mismatch: the frame needs ${frame.diameter} mm, but the seatpost is ${seatpost.diameter} mm.`}
                        </p>
                    )}
                </section>

                <section className={styles.panel}>
                    <h2>{category} options</h2>

                    <ul className={styles.parts}>
                        {parts[category].map((part) => (
                            <li
                                key={`${part.name}-${part.diameter}`}
                                className={styles.partRow}
                            >
                                <div>
                                    <strong>{part.name}</strong>
                                    <p>
                                        {part.diameter
                                            ? category === "Frame"
                                                ? `Takes a ${part.diameter} mm seatpost`
                                                : `${part.diameter} mm seatpost`
                                            : part.spec}
                                    </p>

                                    {otherPart && (
                                        <p className={styles.fit}>
                                            {part.diameter === otherPart.diameter
                                                ? "Diameter matches"
                                                : `Size mismatch · ${part.diameter} mm vs ${otherPart.diameter} mm`}
                                        </p>
                                    )}
                                </div>

                                <button
                                    className={styles.selectButton}
                                    disabled={getSelectedPart() === part}
                                    onClick={() => selectPart(part)}
                                >
                                    {getSelectedPart() === part ? "Selected" : "Select"}
                                </button>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            <footer className={styles.sources}>
                <small>
                    Bike data (modified): © Bike Index and Bike Book contributors.{" "}
                    <a href="https://bikeindex.org/bikebook_schemas/m/trek/2026/fuel-plus-mx-9-9-x0-axs-gen-2">
                        Bike Book by Bike Index
                    </a>
                    {" · "}
                    <a href="https://creativecommons.org/licenses/by-sa/4.0/">
                        CC BY-SA 4.0
                    </a>
                    <br />
                    Seatpost specs:{" "}
                    <a href="https://ritcheylogic.com/bike/seatposts/comp-2-bolt-seatpost">
                        Ritchey Comp 2-Bolt
                    </a>
                </small>
            </footer>
        </main>
    );
}