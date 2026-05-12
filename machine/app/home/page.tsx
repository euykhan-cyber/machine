import Link from "next/link";

export default function Home() {
  return (
    <div className="flex justify-center">
      <div className="w-[80vw] min-h-screen">
        <div className="font-bold mt-4">
          <Link href="/">
            <u>back</u>
          </Link>
        </div>
        <p className="text-[35px] font-bold mt-6">SEWING SHOP</p>

        <p className="text-gray-500 mt-8 text-[25px]">Sewing Machines Top</p>

        <div className="flex justify-between mt-4">
          <div className="flex flex-col">
            <img src="/machine1.png" alt="" width={400} />
            <p className="flex justify-center">1,200k</p>
            <p className="flex justify-center">Singer</p>
            <Link href="/payment">
              <p className="text-green-500 flex justify-center font-extrabold text-[18px]">
                buy
              </p>
            </Link>
          </div>

          <div className="flex flex-col">
            <img src="/machine2.png" alt="" width={400} />
            <p className="flex justify-center">980k</p>
            <p className="flex justify-center">Brother</p>
            <Link href="/payment">
              <p className="text-green-500 flex justify-center font-extrabold text-[18px]">
                buy
              </p>
            </Link>
          </div>

          <div className="flex flex-col">
            <img src="/machine3.png" alt="" width={400} />
            <p className="flex justify-center">1,500k</p>
            <p className="flex justify-center">Juki</p>
            <Link href="/payment">
              <p className="text-green-500 flex justify-center font-extrabold text-[18px]">
                buy
              </p>
            </Link>
          </div>
        </div>

        <p className="text-gray-500 mt-10 text-[25px]">Sewing Accessories</p>

        <div className="flex justify-between mt-4">
          <div className="flex flex-col">
            <img src="/prod1.png" alt="" width={400} />
            <p className="flex justify-center">120k</p>
            <p className="flex justify-center">Kit</p>
            <Link href="/payment">
              <p className="text-green-500 flex justify-center font-extrabold text-[18px]">
                buy
              </p>
            </Link>
          </div>

          <div className="flex flex-col">
            <img src="/prod2.png" alt="" width={400} />
            <p className="flex justify-center">200k</p>
            <p className="flex justify-center">Thread Set</p>
            <Link href="/payment">
              <p className="text-green-500 flex justify-center font-extrabold text-[18px]">
                buy
              </p>
            </Link>
          </div>

          <div className="flex flex-col">
            <img src="/prod3.png" alt="" width={400} />
            <p className="flex justify-center">90k</p>
            <p className="flex justify-center">Needles</p>
            <Link href="/payment">
              <p className="text-green-500 flex justify-center font-extrabold text-[18px]">
                buy
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
