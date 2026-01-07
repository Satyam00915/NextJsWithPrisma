import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-5 min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <span className="text-2xl font-semibold">Todo Application</span>
      <br />
      <div className="flex gap-10">
        <Link
          className="text-md border p-3 bg-white text-black rounded-md cursor-pointer hover:bg-gray-200 active:bg-white"
          href={"/signup"}
        >
          Sign Up to Todo App
        </Link>
        <Link
          className="text-md border p-3 bg-white text-black rounded-md cursor-pointer hover:bg-gray-200 active:bg-white"
          href={"/signin"}
        >
          Sign In to Todo App
        </Link>
      </div>
    </div>
  );
}
