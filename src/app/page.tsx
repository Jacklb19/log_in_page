export default function Home() {
  return (
    <main className="grid grid-cols-5 min-h-screen bg-white">
      <section className="col-span-2 relative flex items-center justify-center bg-gray-300 rounded-2xl overflow-visible m-4">
        <img
          src="shark.svg"
          alt="Illustration"
          className="absolute -right-8 w-auto h-auto scale-110"
        />
      </section>

      <div className="col-span-3 flex flex-col">
        <header className="flex justify-end text-sm text-gray-400 mb-6 font-sans p-9">
          Don’t have an account?
          <p className="ml-1 font-bold text-black">Sign up</p>
        </header>

        <section className="flex flex-1 items-center justify-center text-black tracking-tight">
          <form className="w-full max-w-sm mb-30">
            <h1 className="text-5xl font-bold mb-10 tracking-tighter">
              Sign in
            </h1>

            <p className="font-bold text-sm text-gray-700 mb-4">
              Sing in with Open account
            </p>

            <div className="flex gap-2 font-bold">
              <button
                type="button"
                className="flex-1 flex items-center justify-center gap-1 border-3 border-gray-200 rounded-xl py-2 text-sm"
              >
                <img src="google.svg" alt="Google logo" className="w-7 h-7" />
                Google
              </button>
              <button
                type="button"
                className="flex-1 flex items-center justify-center gap-1 border-3 border-gray-200 rounded-xl py-2 text-sm"
              >
                <img src="apple.svg" alt="Google logo" className="w-7 h-7" />
                Apple ID
              </button>
            </div>

            <div className="border-t-2 border-gray-300 my-8"></div>

            <p className="font-bold text-sm text-gray-700 mb-5">
              Or continue with email adress
            </p>

            <div className="space-y-3">

              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-2">
                  <img
                    src="/email.svg"
                    alt="email"
                    className="h-6 w-6 opacity-30"
                  />
                </span>
                <input
                  id="email"
                  type="email"
                  placeholder="tam@ui8.net"
                  className="w-full bg-gray-100 rounded-lg pl-10 pr-3 py-2 placeholder-gray-700 placeholder:text-sm"
                  required
                />
              </div>

              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <img
                    src="/password.svg"
                    alt="password"
                    className="h-5 w-5 opacity-30"
                  />
                </span>
                <input
                  id="password"
                  type="password"
                  placeholder="•••••••••••••"
                  className="w-full bg-gray-100 rounded-lg pl-10 pr-3 py-2 placeholder-gray-700 placeholder:text-sm"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white rounded-3xl py-3"
              >
                <p className="text-xs font-bold text-gray-200">Start trading</p>
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
