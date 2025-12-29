export default function HeroSection({ data }) {
  const items = Array.isArray(data) ? data : [data];

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 12,
  };

  const thTd = {
    border: "1px solid rgba(0,0,0,0.06)",
    padding: "10px 12px",
    textAlign: "left",
    verticalAlign: "top",
  };

  const imgStyle = { width: 160, height: 96, objectFit: "cover", borderRadius: 8 };

  return (
    <section style={{ padding: 24 }}>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thTd}>ID</th>
            <th style={thTd}>Tagline</th>
            <th style={thTd}>Headline</th>
            <th style={thTd}>Description</th>
            <th style={thTd}>Image</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={item?.id ?? idx}>
              <td style={thTd}>{item?.id ?? item?.ID ?? "-"}</td>
              <td style={thTd}>{item?.tagline ?? "-"}</td>
              <td style={thTd}>{item?.headline ?? "-"}</td>
              <td style={{ ...thTd, maxWidth: "48ch", overflow: "hidden", textOverflow: "ellipsis" }}>
                {item?.description ?? "-"}
              </td>
              <td style={thTd}>
                {(() => {
                  // image can be a string id, an object { id }, or nested; handle both
                  const base = (process.env.NEXT_PUBLIC_DIRECTUS_URL || "").replace(/\/$/, "");
                  let imageId;
                  if (!item?.image) imageId = undefined;
                  else if (typeof item.image === "string") imageId = item.image;
                  else if (typeof item.image === "object") imageId = item.image.id ?? item.imageId ?? item.image_id ?? item.image?.data?.id;

                  if (imageId) {
                    const src = `${base}/assets/${imageId}`;
                    const alt = (typeof item.image === "object" && item.image.filename_download) || item.headline || "image";
                    return <img src={src} alt={alt} style={imgStyle} />;
                  }

                  return "-";
                })()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}