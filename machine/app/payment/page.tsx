import Link from "next/link";

export default function Payment() {
  return (
    <div className="w-screen h-screen bg-gray-100 flex justify-center items-center">
      <div className="w-[40vw] bg-white rounded-3xl shadow-2xl p-10 flex flex-col gap-6">
        <Link href={"/"}>
          <u className="text-gray-500">back</u>
        </Link>

        <div className="flex flex-col items-center">
          <p className="text-[40px] font-extrabold">PAYMENT</p>

          <p className="text-gray-500 mt-2">Complete your purchase</p>
        </div>

        <div className="bg-black rounded-2xl p-6 text-white flex flex-col gap-4">
          <p className="text-[25px] font-bold">TDB BANK</p>

          <div>
            <p className="text-gray-400 text-[14px]">Account Number</p>

            <p className="font-bold text-[22px]">160004000 453265332</p>
          </div>

          <div>
            <p className="text-gray-400 text-[14px]">IBAN</p>

            <p className="font-bold text-[20px]">160004000453265442</p>
          </div>

          <div>
            <p className="text-gray-400 text-[14px]">Account Name</p>

            <p className="font-bold text-[18px]">Euykhan Cyber Store</p>
          </div>
        </div>

        <div className="bg-green-100 rounded-2xl p-4">
          <p className="text-green-700 font-bold text-center">
            After payment send screenshot to support
          </p>
        </div>

        <button className="bg-black text-white h-[60px] rounded-2xl font-bold text-[20px] hover:bg-gray-800 duration-300">
          DONE
        </button>
      </div>
    </div>
  );
}
