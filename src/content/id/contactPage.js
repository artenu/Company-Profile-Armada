// Teks untuk /contact. Alamat, telepon, email, dan WhatsApp ada di content/shared/company.js.
export const contactPage = {
  eyebrow: 'Armada',
  title: 'Bermitra dengan Armada',
  intro:
    'Punya pertanyaan seputar pengiriman atau rantai pasok? Tim kami siap membantu kebutuhan logistik, freight, pergudangan, dan layanan pelabuhan Anda dari awal hingga akhir.',
  details: {
    heading: 'Detail kontak',
    address: 'Alamat',
    phone: 'Telepon',
    email: 'Email',
    whatsapp: 'Hubungi via WhatsApp',
  },
  form: {
    heading: 'Kirim pesan',
    name: 'Nama',
    company: 'Perusahaan',
    email: 'Email',
    phone: 'Telepon',
    message: 'Pesan',
    required: 'wajib diisi',
    submit: 'Kirim Pesan',
    sending: 'Mengirim…',
    // Ditampilkan di bawah tombol agar pengunjung tahu ke mana datanya dikirim.
    note: 'Pesan Anda dikirim langsung ke email tim kami melalui layanan formulir Web3Forms.',
    // Modal setelah pesan diterima Web3Forms. {name} dan {email} diganti dengan isian pengunjung.
    sentTitle: 'Pesan terkirim',
    sent: 'Terima kasih, {name}. Pesan Anda sudah kami terima, dan tim kami akan membalas ke {email}.',
    close: 'Tutup',
    // Tampil jika pengiriman gagal (isi formulir tetap ada). Diikuti alamat email, `failedOr`, dan
    // nomor telepon.
    failed:
      'Pesan belum terkirim. Periksa koneksi internet Anda lalu coba lagi, atau hubungi kami di',
    failedOr: 'atau',
    // {name} dan {company} diganti dengan isian pengunjung.
    subject: 'Pertanyaan dari {name}',
    subjectWithCompany: 'Pertanyaan dari {name} ({company})',
  },
}
