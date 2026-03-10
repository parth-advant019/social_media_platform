"use client";

import { useState } from "react";
import Link from "next/link";
export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const res = await fetch("/api/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        password: form.password,
      }),
    });

    const data = await res.json();

    if (data.success) {
      alert("User created successfully");
    } else {
      alert("Error creating user");
    }
  };

  return (
    <div className="flex flex-col min-h-screen justify-center items-center bg-zinc-50 font-sans px-4 sm:px-6 md:px-8">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-lg">
        <div className="mb-2 text-gray-500 flex justify-center">
          <h2>Create your account</h2>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-2 w-full max-w-md"
        >
          <div>
            <label
              htmlFor=""
              className="block text-sm/6 font-medium text-gray-500"
            >
              User Name
            </label>
            <div className="mt-2">
              <input
                name="name"
                type="text"
                placeholder="Username"
                onChange={handleChange}
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-black border border-gray-400"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor=""
              className="block text-sm/6 font-medium text-gray-500"
            >
              Email
            </label>
            <div className="mt-2">
              <input
                name="email"
                type="email"
                placeholder="email"
                onChange={handleChange}
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-black border border-gray-400"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor=""
              className="block text-sm/6 font-medium text-gray-500"
            >
              Password
            </label>

            <div className="mt-2">
              <input
                name="password"
                type="password"
                placeholder="password"
                onChange={handleChange}
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-black border border-gray-400"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor=""
              className="block text-sm/6 font-medium text-gray-500"
            >
              Confirm Password
            </label>

            <div className="mt-2">
              <input
                name="confirmPassword"
                type="password"
                placeholder="confirmPassword"
                onChange={handleChange}
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-black border border-gray-400"
              />
            </div>
          </div>

          <div className="mt-4">
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              Sign Up
            </button>
          </div>
        </form>
        <div className="mt-6 text-center text-sm text-gray-500">
          All read have an account
          <Link
            href="/"
            className="font-semibold text-indigo-500 hover:text-indigo-400"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
