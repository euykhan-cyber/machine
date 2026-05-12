import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-gray-100 flex justify-center">
      <div className="w-full max-w-6xl flex flex-col px-4">
        <div className="w-full h-16 flex items-center justify-between font-bold">
          <Link href="/" className="flex items-center">
            <img src="/logo.png" alt="logo" className="h-10 w-auto" />
          </Link>

          <div className="flex gap-6 text-sm md:text-base">
            <Link href="/home" className="text-black">
              Нүүр
            </Link>
            <Link href="/machines" className="text-black">
              Машин
            </Link>
            <Link href="/accessories" className="text-black">
              Дагалдах хэрэгсэл
            </Link>
            <Link href="/about" className="text-black">
              Бидний тухай
            </Link>
          </div>
        </div>

        <Link href="/member">
          <p className="text-gray-500 text-center text-sm mt-2">
            Үнэгүй гишүүн болох
          </p>
        </Link>

        <h1 className="font-bold text-3xl md:text-5xl mt-10">
          Мэргэжлийн мэт бүтээ
        </h1>

        <p className="text-gray-600 mt-2 text-sm md:text-base max-w-2xl">
          Brother зэрэг дэлхийн брэндүүдийн түвшний чанартай оёдлын машинууд.
          Өөрийн бүтээлээ илүү хурдан, цэвэрхэн, мэргэжлийн түвшинд хий.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <Link href="/machines1">
            <img
              src="/machine1.png"
              className="rounded-xl w-full object-cover"
            />
            <p className="mt-2 font-bold text-lg text-black">200k</p>
          </Link>
          <Link href="/machines2">
            <img
              src="/machine2.png"
              className="rounded-xl w-full object-cover"
            />
            <p className="mt-2 font-bold text-lg text-black">500k</p>
          </Link>
          <Link href="/machines3">
            <img
              src="/machine3.png"
              className="rounded-xl w-full object-cover"
            />
            <p className="mt-2 font-bold text-lg text-black">100k</p>
          </Link>
        </div>

        <h2 className="font-bold text-3xl mt-10">Шинэ загварууд</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <img src="/prod1.png" className="rounded-xl w-full object-cover" />
          <img src="/prod2.png" className="rounded-xl w-full object-cover" />
          <img src="/prod3.png" className="rounded-xl w-full object-cover" />
        </div>

        <div className="bg-black w-full mt-10 rounded-2xl flex flex-col items-center justify-center px-6 py-16 text-center">
          <h2 className="text-white text-2xl md:text-3xl font-extrabold">
            Оёдлын машин ба бүтээлч хэрэгслүүд
          </h2>

          <p className="text-white text-sm md:text-base mt-4 max-w-2xl">
            Дэлхийн түвшний оёдлын технологиор хувцас урлал, засвар, дизайн
            бүтээ. Энгийн хэрэглээнээс эхлээд мэргэжлийн үйлдвэрлэл хүртэл
            тохиромжтой.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-gray-400 text-xs mt-10">
            <p>© 2026 Оёдлын Дэлгүүр</p>
            <p>Заавар</p>
            <p>Үйлчилгээний нөхцөл</p>
            <p>Нууцлал</p>
            <p>Тусламж</p>
            <p>Холбоо барих</p>
          </div>
        </div>
      </div>
    </div>
  );
}
