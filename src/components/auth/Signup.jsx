import Link from "next/link";
export default function Signup() {
  return (
    <div className="flex flex-col min-h-screen justify-center items-center bg-zinc-50 font-sans px-4 sm:px-6 md:px-8">
      <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-lg">
        <div className="mb-2 text-gray-500 flex justify-center">
          <h2>Create your account</h2>
        </div>

        <form action="" className="flex flex-col gap-2 w-full max-w-md">
          <div>
            <label
              htmlFor=""
              className="block text-sm/6 font-medium text-gray-500"
            >
              User Name
            </label>
            <div className="mt-2">
              <input
                type="text"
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
                type="text"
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
                type="text"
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
                type="text"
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
          <div className="mt-6 text-gray-500 text-center">
            <h2 className="">Or continue with Google </h2>
          </div>
          <div className="mt-4 flex justify-center">
            <button
              type="submit"
              className="flex justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              Google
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
