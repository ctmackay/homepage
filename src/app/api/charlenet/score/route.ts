import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      status: "not_configured",
      message: "Charlenet model service is not connected yet. Route traffic to the model container when it is deployed."
    },
    { status: 501 }
  );
}
