import Link from "next/link";

export default function About() {
  return (
    <div className="w-screen min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="w-[60vw] bg-white p-10 rounded-3xl shadow-xl flex flex-col gap-6">
        <Link href={"/"}>
          <u className="text-gray-500">back</u>
        </Link>

        <h1 className="text-[40px] font-extrabold">ABOUT US</h1>

        <p className="text-gray-600 text-[18px] leading-7">
          Euykhan Cyber Store is a modern online shop focused on sewing
          machines, accessories, and fashion gear. We combine technology and
          style to bring you high-quality products at affordable prices.
        </p>

        <p className="text-gray-600 text-[18px] leading-7">
          Our mission is to help creators, designers, and everyday users find
          the best tools for their work and lifestyle.
        </p>

        <div className="bg-black text-white p-6 rounded-2xl">
          <p className="font-bold text-[20px]">Contact</p>
          <p>📞 +976 90224626</p>
          <p>📧 euykhan@cyber.com</p>
        </div>
      </div>
    </div>
  );
}
