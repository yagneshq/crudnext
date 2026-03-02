"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtVerify } from "jose";
export async function logout() {
  const cookiestore = await cookies();
  cookiestore.delete("token");
  redirect("/login");
}

export async function fetchID() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const screat = new TextEncoder().encode(process.env.JWT_SECRET);
  const { payload } = await jwtVerify(token as string, screat);
  return payload.id as string;
}
