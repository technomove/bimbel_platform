import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="bg-white text-gray-800">

            {/* HERO */}
            <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                <div className="max-w-6xl mx-auto px-6 py-24 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Bimbel Modern untuk Hasil Nyata
                    </h1>
                    <p className="text-lg md:text-xl mb-8">
                        So Educative membantu siswa memahami konsep,
                        bukan sekadar menghafal.
                    </p>

                    <Link
                        to="/login"
                        className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100"
                    >
                        Masuk / Daftar
                    </Link>
                </div>
            </section>

            {/* VALUE */}
            <section className="py-20">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold mb-12">
                        Kenapa So Educative?
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-6 border rounded-lg">
                            <h3 className="font-semibold text-xl mb-2">
                                Tutor Berpengalaman
                            </h3>
                            <p className="text-gray-600">
                                Tutor terlatih dengan metode pengajaran
                                yang sistematis dan mudah dipahami.
                            </p>
                        </div>

                        <div className="p-6 border rounded-lg">
                            <h3 className="font-semibold text-xl mb-2">
                                Kelas Kecil
                            </h3>
                            <p className="text-gray-600">
                                Interaksi maksimal antara tutor dan siswa.
                            </p>
                        </div>

                        <div className="p-6 border rounded-lg">
                            <h3 className="font-semibold text-xl mb-2">
                                Fokus Konsep
                            </h3>
                            <p className="text-gray-600">
                                Menguasai dasar sebelum latihan soal.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROGRAMS */}
            <section className="bg-gray-50 py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">
                        Program Kami
                    </h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-lg shadow-sm">
                            <h3 className="font-semibold text-lg mb-2">
                                Matematika
                            </h3>
                            <p className="text-gray-600">
                                SD, SMP, dan SMA dengan pendekatan logis.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-sm">
                            <h3 className="font-semibold text-lg mb-2">
                                IPA & Sains
                            </h3>
                            <p className="text-gray-600">
                                Belajar sains secara terstruktur dan aplikatif.
                            </p>
                        </div>

                        <div className="bg-white p-6 rounded-lg shadow-sm">
                            <h3 className="font-semibold text-lg mb-2">
                                Persiapan Ujian
                            </h3>
                            <p className="text-gray-600">
                                Strategi belajar efektif menghadapi ujian.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="py-20">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold mb-12">
                        Cara Kerja
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div>
                            <h3 className="font-semibold text-lg mb-2">
                                1. Daftar
                            </h3>
                            <p className="text-gray-600">
                                Buat akun dan pilih program belajar.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">
                                2. Belajar
                            </h3>
                            <p className="text-gray-600">
                                Ikuti kelas dengan tutor pilihan.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">
                                3. Berkembang
                            </h3>
                            <p className="text-gray-600">
                                Tingkatkan pemahaman dan prestasi.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 text-center bg-blue-600 text-white">
                <h2 className="text-3xl font-bold mb-4">
                    Siap Mulai Belajar Lebih Efektif?
                </h2>
                <p className="mb-8">
                    Bergabung bersama siswa lain di So Educative.
                </p>

                <Link
                    to="/login"
                    className="bg-white text-blue-600 px-10 py-3 rounded-full font-semibold hover:bg-gray-100"
                >
                    Mulai Sekarang
                </Link>
            </section>

            {/* FOOTER */}
            <footer className="bg-gray-100 py-6 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} So Educative. All rights reserved.
            </footer>
        </div>
    );
}
