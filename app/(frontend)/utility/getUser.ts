"use server";
import { cookies } from "next/headers";

const getUser = async () => {
  const cookie = await cookies();
  const userId = cookie?.get("userId")?.value || "user";
  const role = cookie?.get("role")?.value || "user";

  return { userId, role };
};

export default getUser;
