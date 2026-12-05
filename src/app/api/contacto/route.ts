import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    { error: "El formulario interno no está habilitado. Utilizá el canal de contacto publicado." },
    { status: 503 },
  );
}
