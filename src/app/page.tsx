
export default function Home() {
  return (
    <main className="grid grid-cols-5 min-h-screen bg-white">

      <section className="col-span-2 relative flex items-center justify-center bg-gray-100 rounded-2xl overflow-visible m-4">
        <img
          src="shark.svg"
          alt="Illustration"
          className="absolute -right-8 w-auto h-auto scale-110"
        />
      </section>

      <div className="col-span-3 flex flex-col">
        <header className="flex justify-end text-sm text-gray-400 mb-6 font-sans p-9">
          Don’t have an account?
          <p className="ml-1 font-bold text-black">
            Sign up
          </p>
        </header>

        <section className="flex flex-1 items-center justify-center text-black">
          <form className="w-full max-w-sm ">
            <h1 className="text-5xl font-bold mb-10">Sign in</h1>

            <p className="font-bold text-black mb-6">Sing in with Open account</p>

            <div className="flex gap-4 font-bold">
              <button
                type="button"
                className="flex-1 flex items-center justify-center gap-2 border-3 border-gray-200 rounded-xl py-2"
              >
                <img src="google.svg" alt="Google logo" className="w-8 h-8" />
                Google
              </button>
              <button 
                type="button"
                className="flex-1 flex items-center justify-center gap-2 border-3 border-gray-200 rounded-xl py-2"
              >
                <img src="apple.svg" alt="Google logo" className="w-8 h-8" />
                Apple ID
              </button>
            </div>

            <div className="border-t-2 border-gray-300 my-8"></div>

            <p className="font-bold text-black mb-6">Sing in with Open account</p>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full border rounded-lg px-3 py-2"
                required
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                className="w-full border rounded-lg px-3 py-2"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white rounded-lg py-2"
            >
              Start trading
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
