"use client";

import { useState } from "react";
import states from "@/data/us-states.json";
import { travel } from "@/data/site";

export default function TravelCard() {
  const [hover, setHover] = useState(null);
  const visited = new Set(travel.states);

  return (
    <div className="card pad travel">
      <div className="tmap">
        <div className="thead">
          <h2 className="sec">Road trips</h2>
          <span>
            <b>{visited.size}</b>
            <span className="c"> / 50 states</span>
          </span>
        </div>
        <svg
          className="usmap"
          viewBox="0 0 975 610"
          role="img"
          aria-label={`Map of US states visited: ${travel.states.join(", ")}`}
          onMouseLeave={() => setHover(null)}
        >
          {states.map(([name, d]) => (
            <path key={name} d={d} className={visited.has(name) ? "on" : ""} onMouseEnter={() => setHover(name)}>
              <title>{name}</title>
            </path>
          ))}
        </svg>
        <p className="c thover">{hover ? `${hover}${visited.has(hover) ? " · visited" : ""}` : "Hover a state"}</p>
      </div>

      <div className="tcountries">
        <div className="thead">
          <h2 className="sec">Countries</h2>
          <span>
            <b>{travel.countries.length}</b>
            <span className="c"> visited</span>
          </span>
        </div>
        <div className="chips">
          {travel.countries.map(([code, name]) => (
            <span className="chip" key={code}>
              <b>{code}</b> {name}
            </span>
          ))}
        </div>
        <p className="obs">
          <span className="c">Obsession</span>
          <span className="chip dream">
            <b>{travel.obsession[0]}</b> {travel.obsession[1]}
          </span>
          <span className="c">Next stop</span>
        </p>
      </div>
    </div>
  );
}
