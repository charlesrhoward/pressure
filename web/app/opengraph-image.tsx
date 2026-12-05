import { ImageResponse } from "next/og";

export const alt = "Pressure — terminal-native memory investigation for macOS";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const mark = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M5 32V8h15c7 0 11 4 11 10s-4 10-11 10h-7v4H5Z" fill="#53d3ff"/><path d="M13 14v8h7c2.5 0 4-1.3 4-4s-1.5-4-4-4h-7Z" fill="#090c10"/><path d="M28 29h5v5h-5z" fill="#f7b955"/></svg>`,
).toString("base64");

const processes = [
  { name: "Docker Desktop", memory: "6.82 GB", change: "+1.24 GB", color: "#f7b955" },
  { name: "Code Helper", memory: "2.14 GB", change: "+684 MB", color: "#53d3ff" },
  { name: "WindowServer", memory: "842 MB", change: "+92 MB", color: "#65d28a" },
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          padding: "38px 52px 30px",
          overflow: "hidden",
          backgroundColor: "#090c10",
          backgroundImage: "radial-gradient(#53d3ff24 1px, transparent 1px)",
          backgroundSize: "12px 12px",
          color: "#e6edf3",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -245,
            right: -150,
            width: 620,
            height: 620,
            border: "1px solid #53d3ff35",
            borderRadius: 620,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -155,
            right: -60,
            width: 440,
            height: 440,
            border: "1px dashed #53d3ff40",
            borderRadius: 440,
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <img src={`data:image/svg+xml;base64,${mark}`} width={44} height={44} />
            <div style={{ marginLeft: 10, fontSize: 34, fontWeight: 700, letterSpacing: -2 }}>
              pressure
            </div>
          </div>
          <div style={{ color: "#738392", fontSize: 15, letterSpacing: 3 }}>PRESSURE.SH</div>
        </div>

        <div style={{ display: "flex", flex: 1, alignItems: "center", padding: "24px 0 28px" }}>
          <div style={{ display: "flex", flexDirection: "column", width: 515 }}>
            <div style={{ color: "#53d3ff", fontSize: 15, fontWeight: 700, letterSpacing: 2 }}>
              /// TERMINAL MEMORY DIAGNOSTICS
            </div>
            <div style={{ display: "flex", flexDirection: "column", marginTop: 24, fontSize: 88, fontWeight: 700, lineHeight: 0.98, letterSpacing: -6 }}>
              <div>Find the</div>
              <div style={{ color: "#53d3ff" }}>pressure.</div>
            </div>
            <div style={{ width: 450, marginTop: 25, color: "#a5b2bf", fontSize: 22, lineHeight: 1.4 }}>
              See what’s growing, which helper is running away, and when your Mac is running out of room.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 525,
              height: 338,
              marginLeft: 42,
              overflow: "hidden",
              border: "1px solid #3b4957",
              borderRadius: 10,
              backgroundColor: "#0c1116",
              boxShadow: "0 24px 70px #00000080",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", height: 45, padding: "0 18px", borderBottom: "1px solid #27313d", backgroundColor: "#151c23" }}>
              <div style={{ width: 9, height: 9, borderRadius: 9, backgroundColor: "#53d3ff" }} />
              <div style={{ width: 9, height: 9, marginLeft: 7, borderRadius: 9, backgroundColor: "#3b4651" }} />
              <div style={{ width: 9, height: 9, marginLeft: 7, borderRadius: 9, backgroundColor: "#3b4651" }} />
              <div style={{ marginLeft: 18, color: "#d0dae3", fontSize: 14 }}>pressure --mock</div>
              <div style={{ marginLeft: "auto", color: "#f7b955", fontSize: 11, letterSpacing: 2 }}>● LIVE</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", padding: "21px 23px", fontFamily: "monospace" }}>
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
                <div style={{ color: "#91a0ae", fontSize: 12, letterSpacing: 2 }}>MEMORY PRESSURE</div>
                <div style={{ color: "#f7b955", fontSize: 30, fontWeight: 700 }}>84.2%</div>
              </div>
              <div style={{ display: "flex", marginTop: 12 }}>
                {Array.from({ length: 18 }, (_, index) => (
                  <div
                    key={index}
                    style={{
                      width: 20,
                      height: 7,
                      marginRight: 5,
                      backgroundColor: index < 15 ? (index > 12 ? "#f7b955" : "#53d3ff") : "#27313d",
                    }}
                  />
                ))}
              </div>

              <div style={{ display: "flex", marginTop: 24, paddingBottom: 9, borderBottom: "1px solid #27313d", color: "#738392", fontSize: 11, letterSpacing: 1 }}>
                <div style={{ width: 225 }}>PROCESS</div>
                <div style={{ width: 120 }}>MEMORY</div>
                <div>24H CHANGE</div>
              </div>
              {processes.map((process) => (
                <div key={process.name} style={{ display: "flex", alignItems: "center", marginTop: 15, fontSize: 14 }}>
                  <div style={{ width: 225, color: "#e6edf3" }}>{process.name}</div>
                  <div style={{ width: 120, color: "#e6edf3" }}>{process.memory}</div>
                  <div style={{ color: process.color }}>{process.change}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 20, borderTop: "1px solid #27313d" }}>
          <div style={{ display: "flex", color: "#53d3ff", fontSize: 17, fontFamily: "monospace" }}>
            <span style={{ marginRight: 8, color: "#738392" }}>$</span>curl -fsSL https://pressure.sh/install.sh | sh
          </div>
          <div style={{ color: "#738392", fontSize: 12, letterSpacing: 2 }}>MACOS · FREE + OPEN SOURCE</div>
        </div>
      </div>
    ),
    size,
  );
}
