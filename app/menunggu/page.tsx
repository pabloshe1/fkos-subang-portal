import Link from "next/link"

export default function MenungguPage() {
  return (
    <main className="min-h-screen bg-[#F5F7F5] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center">
        <div className="w-20 h-20 mx-auto bg-yellow-100 rounded-full flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        
        <h1 className="text-2xl font-bold text-[#1B5E20] mb-3">Menunggu Persetujuan</h1>
        <p className="text-gray-600 mb-6">
          Akun kamu sudah terdaftar dan sedang menunggu persetujuan dari Super Admin FKOS.
        </p>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-800">
            Biasanya proses approval memakan waktu <strong>1x24 jam</strong>. Kamu akan bisa login setelah akun diaktifkan.
          </p>
        </div>

        <Link 
          href="/login" 
          className="inline-block px-6 py-2 rounded-lg bg-[#1B5E20] text-white font-semibold hover:bg-[#145218] transition"
        >
          Kembali ke Login
        </Link>
      </div>
    </main>
  )
}
