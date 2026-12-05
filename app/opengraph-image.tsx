import { ImageResponse } from "next/og";

export const alt = "Masitha Bandara — Advanced IT, taught properly";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f5f1e8",
          color: "#17181b",
          padding: "60px 68px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-120px",
            top: "-140px",
            width: "460px",
            height: "460px",
            borderRadius: "999px",
            background: "rgba(168, 67, 31, 0.12)",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <div
            style={{
              width: "46px",
              height: "46px",
              borderRadius: "13px",
              background: "#17181b",
              color: "#f5f1e8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              fontFamily: "Georgia, serif",
            }}
          >
            M
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "21px", fontWeight: 600 }}>
              Masitha Bandara
            </span>
            <span
              style={{
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "#6b675e",
                fontFamily: "monospace",
              }}
            >
              ADVANCED IT
            </span>
          </div>
          <span
            style={{
              marginLeft: "auto",
              fontSize: "12px",
              letterSpacing: "0.16em",
              color: "#6b675e",
              fontFamily: "monospace",
            }}
          >
            YOUTUBE · NOTES · CODE
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <span
            style={{
              fontSize: "84px",
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
              maxWidth: "940px",
              display: "flex",
            }}
          >
            Learn how it{" "}
            <span style={{ color: "#a8431f" }}>
              actually
            </span>{" "}
            works.
          </span>
          <span
            style={{
              fontSize: "22px",
              color: "#6b675e",
              display: "flex",
              fontFamily: "Arial, sans-serif",
            }}
          >
            Machine learning · Python · web engineering · computer science
          </span>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "monospace",
            fontSize: "13px",
            letterSpacing: "0.1em",
            color: "#6b675e",
          }}
        >
          <span>masithabandara.vercel.app</span>
          <span>SINHALA + ENGLISH</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
