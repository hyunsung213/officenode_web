import { ImageResponse } from "next/og";

export const alt = "OfficeNode AI — 외부 유출 0%, 추가 서버 0원 사내 문서 AI";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0E1113",
          color: "#F7F6F2",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                backgroundColor: "#0F5E56",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 800,
                color: "#FEF08A",
              }}
            >
              O
            </div>
            <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
              OfficeNode AI
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "9999px",
              border: "1px solid #283037",
              backgroundColor: "#161B1E",
              color: "#34B8A6",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            100% Air-Gapped On-Premise Document AI
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.03em",
            }}
          >
            <span>Zero Cloud Leakage.</span>
            <span style={{ color: "#F5C451" }}>Zero Extra Server Cost.</span>
          </div>
          <div style={{ display: "flex", fontSize: "24px", color: "#98A2AD", lineHeight: 1.45 }}>
            Distributed idle-PC indexing, HWP/PDF/Excel/DRM parsing, 4-channel RBAC, and highlighted
            source citations — verified on 502.91 GB &amp; 44.22M vectors.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "32px",
            borderTop: "1px solid #283037",
            paddingTop: "28px",
          }}
        >
          {[
            { label: "External Egress", value: "0 Byte" },
            { label: "Verified Vectors", value: "44.22M" },
            { label: "10-User Search p95", value: "801 ms" },
            { label: "Idle Vacate Time", value: "0.25 s" },
          ].map((item) => (
            <div
              key={item.label}
              style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1 }}
            >
              <span style={{ fontSize: "30px", fontWeight: 700, color: "#F7F6F2" }}>
                {item.value}
              </span>
              <span style={{ fontSize: "15px", color: "#98A2AD" }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
