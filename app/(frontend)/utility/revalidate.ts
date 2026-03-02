"use server";
import { revalidateTag } from "next/cache";

const revalidate = async () => {
  revalidateTag("viewFormData", "max");
};
export default revalidate;
