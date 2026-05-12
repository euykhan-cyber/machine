import Link from "next/link";

export default function Member() {
  return (
    <div>
      <Link href="/">
        <p>back</p>
      </Link>

      <img src="/k1.png" width={300} />

      <Link href="/payment">
        <button>buy</button>
      </Link>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <Link
          href="/machines/1"
          className="bg-white p-4 rounded-2xl shadow-lg hover:scale-105 transition"
        >
          <img src="/machine1.png" className="rounded-xl w-full" />
          <p className="mt-2 font-bold">Brother Machine</p>
          <p className="text-gray-500">200k</p>
        </Link>

        <Link
          href="/machines/2"
          className="bg-white p-4 rounded-2xl shadow-lg hover:scale-105 transition"
        >
          <img src="/machine2.png" className="rounded-xl w-full" />
          <p className="mt-2 font-bold">Singer Heavy Duty</p>
          <p className="text-gray-500">500k</p>
        </Link>

        <Link
          href="/machines/3"
          className="bg-white p-4 rounded-2xl shadow-lg hover:scale-105 transition"
        >
          <img src="/machine3.png" className="rounded-xl w-full" />
          <p className="mt-2 font-bold">JUKI Industrial</p>
          <p className="text-gray-500">100k₮</p>
        </Link>
      </div>
    </div>
  );
}
