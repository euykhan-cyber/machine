import Link from "next/link";

export default function Accessories() {
  return (
    <div className="flex justify-center">
      <div className="w-[80vw] h-[200vh]">
        <div className="font-bold">
          <Link href={"/"}>
            <u>back</u>
          </Link>
        </div>

        <div className="flex justify-between">
          <img src="/s1.png" alt="" width={500} />
          <img src="/s2.png" alt="" width={500} />
          <img src="/s3.png" alt="" width={500} />
        </div>

        <div>
          <p className="text-gray-500 mt-8 text-[30px]">Sewing Machines</p>
        </div>

        <div className="flex justify-between">
          <div className="flex flex-col">
            <img src="/m1.png" alt="" width={500} />
            <p className="flex justify-center">450k</p>
            <p className="flex justify-center">Brother Sewing Machine</p>

            <Link href={"/payment"}>
              <p className="text-green-500 flex justify-center font-extrabold text-[20px]">
                buy
              </p>
            </Link>
          </div>

          <div className="flex flex-col">
            <img src="/m2.png" alt="" width={500} />
            <p className="flex justify-center">600k</p>
            <p className="flex justify-center">Singer Heavy Duty</p>

            <Link href={"/payment"}>
              <p className="text-green-500 flex justify-center font-extrabold text-[20px]">
                buy
              </p>
            </Link>
          </div>

          <div className="flex flex-col">
            <img src="/m3.png" alt="" width={500} />
            <p className="flex justify-center">700k</p>
            <p className="flex justify-center">JUKI Industrial Machine</p>

            <Link href={"/payment"}>
              <p className="text-green-500 flex justify-center font-extrabold text-[20px]">
                buy
              </p>
            </Link>
          </div>
        </div>

        <div>
          <p className="text-gray-500 mt-8 text-[30px]">Accessories</p>
        </div>

        <div className="flex justify-between">
          <div className="flex flex-col">
            <img src="/a1.png" alt="" width={500} />
            <p className="flex justify-center">20k</p>
            <p className="flex justify-center">Sewing Needles Set</p>

            <Link href={"/payment"}>
              <p className="text-green-500 flex justify-center font-extrabold text-[20px]">
                buy
              </p>
            </Link>
          </div>

          <div className="flex flex-col">
            <img src="/a2.png" alt="" width={500} />
            <p className="flex justify-center">15k</p>
            <p className="flex justify-center">Thread Collection</p>

            <Link href={"/payment"}>
              <p className="text-green-500 flex justify-center font-extrabold text-[20px]">
                buy
              </p>
            </Link>
          </div>

          <div className="flex flex-col">
            <img src="/a3.png" alt="" width={500} />
            <p className="flex justify-center">30k</p>
            <p className="flex justify-center">Fabric Cutting Kit</p>

            <Link href={"/payment"}>
              <p className="text-green-500 flex justify-center font-extrabold text-[20px]">
                buy
              </p>
            </Link>
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <div className="flex flex-col">
            <img src="/a4.png" alt="" width={500} />
            <p className="flex justify-center">40k</p>
            <p className="flex justify-center">Premium Fabric Pack</p>

            <Link href={"/payment"}>
              <p className="text-green-500 flex justify-center font-extrabold text-[20px]">
                buy
              </p>
            </Link>
          </div>

          <div className="flex flex-col">
            <img src="/a5.png" alt="" width={500} />
            <p className="flex justify-center">25k</p>
            <p className="flex justify-center">Sewing Tool Kit</p>

            <Link href={"/payment"}>
              <p className="text-green-500 flex justify-center font-extrabold text-[20px]">
                buy
              </p>
            </Link>
          </div>

          <div className="flex flex-col">
            <img src="/a6.png" alt="" width={500} />
            <p className="flex justify-center">18</p>
            <p className="flex justify-center">Color Threads Bundle</p>

            <Link href={"/payment"}>
              <p className="text-green-500 flex justify-center font-extrabold text-[20px]">
                buy
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
