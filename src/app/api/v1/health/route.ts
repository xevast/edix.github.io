export async function GET() {
  return Response.json(
    {
      status: "ok",
      service: "edix-pdf-web",
      version: process.env.npm_package_version ?? "0.1.0",
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
