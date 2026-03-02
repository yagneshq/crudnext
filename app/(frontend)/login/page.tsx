"use client";

import { ErrorMessage, Formik, Form, Field } from "formik";
import { useState } from "react";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Login = () => {
  const [hidePassword, setHidePassword] = useState(true);
  const router = useRouter();

  const loginValidationSchema = Yup.object().shape({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  return (
    <div className="bg-amber-200 flex flex-col justify-start items-center min-h-screen w-full">
      <div className="m-4 bg-amber-100 p-4 rounded text-center">
        <p className="text-amber-600 text-lg font-semibold">Login to Yag.</p>
      </div>

      <div className="bg-white p-6 rounded shadow-md w-80">
        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={loginValidationSchema}
          onSubmit={async (
            { email, password },
            { setSubmitting, resetForm },
          ) => {
            try {
              const res = await fetch("/api/login", {
                method: "POST",
                body: JSON.stringify({ email, password  }),
                headers: { "Content-Type": "application/json" },
              });

              const data = await res.json();

              if (!res.ok) {
                alert(data.message || data.error || "Authentication failed");
                return;
              }

              alert("Login successful ✅");
              resetForm();
              router.push("/");
            } catch (error) {
              console.error("Login error:", error);
              alert("An error occurred during login");
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting }) => (
            <Form className="flex flex-col gap-4">
              <div>
                <label className="block mb-1 font-medium">Email</label>
                <Field
                  name="email"
                  type="email"
                  placeholder="Enter email"
                  className="border p-2 w-full rounded focus:ring-2 focus:ring-amber-500 outline-none"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">Password</label>
                <div className="relative">
                  <Field
                    name="password"
                    type={hidePassword ? "password" : "text"}
                    placeholder="Enter password"
                    className="border p-2 w-full rounded focus:ring-2 focus:ring-amber-500 outline-none pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setHidePassword((prev) => !prev)}
                    className="absolute right-3 top-2.5 text-sm text-gray-500 hover:text-amber-600 transition"
                  >
                    {hidePassword ? "Show" : "Hide"}
                  </button>
                </div>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-amber-500 text-white py-2 rounded hover:bg-amber-600 transition font-semibold disabled:bg-amber-300 shadow-sm"
              >
                {isSubmitting ? "Logging in..." : "Login"}
              </button>
            </Form>
          )}
        </Formik>

        <div className="mt-6 text-center border-t pt-4">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="text-amber-600 hover:underline font-semibold ml-1"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
