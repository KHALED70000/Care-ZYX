import Banner from "@/Component/Banner";
import Image from "next/image";
import Link from "next/link";


export const metadata = {
  title: "Care.xyz | Baby Sitting & Elderly Care Service",
  description:
    "Reliable and trusted baby sitting, elderly care, and home care services. Easy booking, secure caregiving for your loved ones.",
};

export default function Home() {
  return (
    <div>

      <Banner></Banner>
      <main className="w-full">

  {/* ================= Banner Section ================= */}
  <section className="relative h-[70vh] w-full">
    <Image
      src="https://images.unsplash.com/photo-1516575150278-77136aed6920"
      alt="Family caregiving support"
      fill
      priority
      className="object-cover"
    />
    <div className="absolute inset-0 bg-black/50 flex items-center">
      <div className="container mx-auto px-6 text-white max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Reliable Care for <br /> Your Loved Ones
        </h1>
        <p className="mt-4 text-lg">
          Trusted baby sitting, elderly care, and home nursing services —
          safe, secure, and professional.
        </p>
        <Link
          href="/services"
          className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
        >
          Explore Services
        </Link>
      </div>
    </div>
  </section>

  {/* ================= About Section ================= */}
  <section className="py-16 bg-gray-50">
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h2 className="text-3xl font-bold mb-4">
          About Care.xyz
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Care.xyz একটি নির্ভরযোগ্য caregiving প্ল্যাটফর্ম যেখানে
          শিশু, বৃদ্ধ এবং অসুস্থ ব্যক্তিদের জন্য
          প্রশিক্ষিত ও trusted caretaker পাওয়া যায়।
          আমাদের লক্ষ্য caregiving কে সহজ, নিরাপদ এবং
          সবার জন্য অ্যাক্সেসযোগ্য করা।
        </p>
      </div>
      <Image
        src="https://images.unsplash.com/photo-1581578731548-c64695cc6952"
        alt="Professional elderly care"
        width={500}
        height={350}
        className="rounded-xl shadow"
      />
    </div>
  </section>

  {/* ================= Services Section ================= */}
  <section className="py-16">
    <div className="container mx-auto px-6">
      <h2 className="text-3xl font-bold text-center mb-12">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Baby Care */}
        <div className="bg-white rounded-xl shadow hover:shadow-lg transition">
          <Image
            src="https://images.unsplash.com/photo-1544776523-9e8e5b8b6f5d"
            alt="Babysitting service"
            width={400}
            height={250}
            className="rounded-t-xl object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">
              Baby Sitting
            </h3>
            <p className="text-gray-600 mb-4">
              Safe and loving care for your children at home.
            </p>
            <Link
              href="/service/baby-care"
              className="text-blue-600 font-semibold"
            >
              View Details →
            </Link>
          </div>
        </div>

        {/* Elderly Care */}
        <div className="bg-white rounded-xl shadow hover:shadow-lg transition">
          <Image
            src="https://images.unsplash.com/photo-1603398938378-e54eab446dde"
            alt="Elderly care service"
            width={400}
            height={250}
            className="rounded-t-xl object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">
              Elderly Care
            </h3>
            <p className="text-gray-600 mb-4">
              Professional care and daily assistance for senior members.
            </p>
            <Link
              href="/service/elderly-care"
              className="text-blue-600 font-semibold"
            >
              View Details →
            </Link>
          </div>
        </div>

        {/* Sick Care */}
        <div className="bg-white rounded-xl shadow hover:shadow-lg transition">
          <Image
            src="https://images.unsplash.com/photo-1584515933487-779824d29309"
            alt="Home nursing care"
            width={400}
            height={250}
            className="rounded-t-xl object-cover"
          />
          <div className="p-6">
            <h3 className="text-xl font-semibold mb-2">
              Sick Care
            </h3>
            <p className="text-gray-600 mb-4">
              Home-based nursing and recovery support services.
            </p>
            <Link
              href="/service/sick-care"
              className="text-blue-600 font-semibold"
            >
              View Details →
            </Link>
          </div>
        </div>

      </div>
    </div>
  </section>

  {/* ================= Testimonials ================= */}
  <section className="py-16 bg-blue-50">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-3xl font-bold mb-10">
        Trusted by Families
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          ⭐⭐⭐⭐⭐
          <p className="mt-4 text-gray-600">
            “Care.xyz helped me find a trusted babysitter within hours.”
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          ⭐⭐⭐⭐⭐
          <p className="mt-4 text-gray-600">
            “Professional elderly care service. Highly recommended.”
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          ⭐⭐⭐⭐⭐
          <p className="mt-4 text-gray-600">
            “Easy booking and excellent caretaker support.”
          </p>
        </div>
      </div>
    </div>
  </section>

</main>

    </div>
  );
}
