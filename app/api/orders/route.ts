import { NextResponse } from "next/server";
import { getProduct } from "@/lib/catalog";
import { getPool } from "@/lib/db";

export const runtime = "nodejs";

const usernamePattern = /^[A-Za-z0-9_]{3,16}$/;

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Data pesanan tidak valid." },
      { status: 400 },
    );
  }

  const { productId, username } = body as Record<string, unknown>;

  if (typeof productId !== "string" || typeof username !== "string") {
    return NextResponse.json(
      { error: "Produk dan username wajib diisi." },
      { status: 400 },
    );
  }

  const normalizedUsername = username.trim();
  const product = getProduct(productId);

  if (!product) {
    return NextResponse.json(
      { error: "Produk tidak ditemukan." },
      { status: 400 },
    );
  }

  if (!usernamePattern.test(normalizedUsername)) {
    return NextResponse.json(
      { error: "Username harus 3–16 karakter: huruf, angka, atau _." },
      { status: 400 },
    );
  }

  try {
    const result = await getPool().query<{ id: string }>(
      `INSERT INTO orders (product_id, product_name, username, amount, status)
       VALUES ($1, $2, $3, $4, 'pending_payment')
       RETURNING id`,
      [product.id, product.name, normalizedUsername, product.price],
    );

    return NextResponse.json(
      {
        orderId: result.rows[0].id,
        status: "pending_payment",
        message: "Pesanan tersimpan dan menunggu pembayaran.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Gagal menyimpan pesanan:", error);
    return NextResponse.json(
      { error: "Pesanan belum dapat disimpan. Periksa koneksi database." },
      { status: 503 },
    );
  }
}
