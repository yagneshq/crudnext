"use client";
import Link from "next/link";
import { logout } from "@/app/actions";
const Navbar = () => {
  return (
    <nav
      style={{
        margin: "40px",
        backgroundColor: "yellow",
        width: "auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Link href="/"> Home </Link>
      <Link href="/form"> Form </Link>
      <Link href="/view"> View </Link> <Link href="/login"> login </Link>{" "}
      <Link href="/signup"> signup </Link>
      <button onClick={logout}> Logout </button>
    </nav>
  );
};
export default Navbar;
