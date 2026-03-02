"use server";

// import { cacheTag } from "next/cache";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export const readData = async () => {
  //   "use cache";
  //   cacheTag("readDate");
  try {
    const response = await fetch(`${API_BASE_URL}/api/get-user`);
    const data = await response.json();
     
    return data.data;
  } catch (err) {
    console.error("err while reading users", err);
  }
};
