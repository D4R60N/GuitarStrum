import React from "react";
import {CHORD_DB} from "./ChordsUtils.tsx";

export const ChordBox = ({chord}: { chord: string }) => {
    const frets = CHORD_DB[chord] || [-1, 0, 0, 0, 0, 0];
    return (
        <div className="chord-box-wrapper">
            <div className="chord-box-name">{chord}</div>
            <svg width="55" height="70" viewBox="0 0 60 75">
                <line x1="10" y1="18" x2="50" y2="18" stroke="#333" strokeWidth="3"/>
                {[28, 38, 48, 58].map((y, i) => (
                    <line key={i} x1="10" y1={y} x2="50" y2={y} stroke="#bbb" strokeWidth="1"/>
                ))}
                {[10, 18, 26, 34, 42, 50].map((x, i) => (
                    <line key={i} x1={x} y1="18" x2={x} y2="58" stroke="#bbb" strokeWidth="1"/>
                ))}
                {frets.map((fret, stringIdx) => {
                    const x = 10 + stringIdx * 8;
                    if (fret === -1) return <text key={stringIdx} x={x} y="13" fontSize="9" textAnchor="middle"
                                                  fill="#888">×</text>;
                    if (fret === 0) return <circle key={stringIdx} cx={x} cy="10" r="2.5" fill="none" stroke="#666"
                                                   strokeWidth="1"/>;
                    return <circle key={stringIdx} cx={x} cy={18 + fret * 10 - 5} r="3.5" fill="#d63384"/>;
                })}
            </svg>
        </div>
    );
};