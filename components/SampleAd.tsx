"use client";

import { useState } from "react";
import { site } from "@/data/content";

type Destination = (typeof site.destinations)[number];
type Audience = (typeof site.audiences)[number];

const artMap: Record<Destination, string> = {
  Alappuzha: "/ads/alappuzha.svg",
  Munnar: "/ads/munnar.svg",
  Wayanad: "/ads/wayanad.svg",
};

export default function SampleAd() {
  const [destination, setDestination] = useState<Destination>("Alappuzha");
  const [audience, setAudience] = useState<Audience>("Families");

  const [headlinePrefix, bodyPrefix] = site.audienceCopy[audience];
  const detail = site.destinationDetails[destination];

  return (
    <section id="lab">
      <div className="wrap two-col">
        <div>
          <h2 className="t">
            {site.sampleAdHeading}
            <span className="acc">{site.sampleAdHeadingAccent}</span>
          </h2>
          <p className="sub">{site.sampleAdSub}</p>
        </div>
        <div className="lab">
          <div>
            <p>Destination</p>
            <div className="chips" id="d">
              {site.destinations.map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={destination === d}
                  onClick={() => setDestination(d)}
                >
                  {d}
                </button>
              ))}
            </div>
            <p>Audience</p>
            <div className="chips" id="a">
              {site.audiences.map((a) => (
                <button
                  key={a}
                  type="button"
                  aria-pressed={audience === a}
                  onClick={() => setAudience(a)}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
          <div className="ad" aria-live="polite">
            <small>{site.sampleAdLabel}</small>
            <div
              className="art"
              style={{ backgroundImage: `url("${artMap[destination]}")` }}
            >
              <b id="place">{destination}</b>
            </div>
            <h3 id="head">
              {headlinePrefix} {destination}
            </h3>
            <p id="body">
              {bodyPrefix} {detail}.
            </p>
            <span className="btn sm">{site.sampleAdCta}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
