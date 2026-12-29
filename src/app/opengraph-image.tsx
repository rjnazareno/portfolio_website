import { ImageResponse } from "next/og";

export const alt = "Resty James Nazareno, full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The preview card shown when the site is shared on LinkedIn, Messenger or Slack.
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#161616",
          color: "#f7f7f4",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 56, opacity: 0.8 }}>Resty James</div>
          <div style={{ fontSize: 160, lineHeight: 1, letterSpacing: -6 }}>NAZARENO</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 38 }}>
          <div>Full-Stack Developer</div>
          <div style={{ opacity: 0.65 }}>HRIS, CRM, inventory and ticketing systems, plus AI developer tools</div>
        </div>
      </div>
    ),
    size,
  );
}
