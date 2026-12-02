import { NextRequest, NextResponse } from "next/server";

// Only proxy images from our own storage hosts
const ALLOWED_HOSTS = ["globalkarobar.com.np", "minio.esqroll.com"];

export async function GET(req: NextRequest) {
  const src = req.nextUrl.searchParams.get("url");
  const name = req.nextUrl.searchParams.get("name") || "QR";

  if (!src) {
    return NextResponse.json({ message: "Missing url" }, { status: 400 });
  }

  let target: URL;
  try {
    target = new URL(src);
  } catch {
    return NextResponse.json({ message: "Invalid url" }, { status: 400 });
  }

  const allowed = ALLOWED_HOSTS.some(
    (host) => target.hostname === host || target.hostname.endsWith(`.${host}`)
  );
  if (!["http:", "https:"].includes(target.protocol) || !allowed) {
    return NextResponse.json({ message: "Host not allowed" }, { status: 403 });
  }

  const upstream = await fetch(target.toString());
  const contentType = upstream.headers.get("content-type") || "";
  if (!upstream.ok || !contentType.startsWith("image/")) {
    return NextResponse.json({ message: "Failed to fetch QR" }, { status: 502 });
  }

  const ext = contentType.split("/")[1]?.split(";")[0] || "png";
  const fileName = `${name.replace(/[^\w.-]+/g, "_")}-QR.${ext}`;

  return new NextResponse(upstream.body, {
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename="${fileName}"`,
    },
  });
}
