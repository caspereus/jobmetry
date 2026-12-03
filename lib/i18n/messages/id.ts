import type { Messages } from "@/lib/i18n/messages/en";

export const id: Messages = {
  common: {
    none: "Tidak ada",
    save: "Simpan",
    cancel: "Batal",
    loading: "Memuat",
    na: "T/A",
    mainNavigation: "Navigasi utama",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    footer: "Footer",
    signOut: "Keluar",
    appName: "Jobmetry",
    upTo: "Hingga {amount}",
    to: "hingga",
    day: "1 hari",
    days: "{count} hari",
    min: "{count} mnt",
    hr: "{count} jam",
    hrMin: "{hours} jam {minutes} mnt",
  },
  settings: {
    title: "Pengaturan",
    sections: {
      label: "Bagian pengaturan",
      account: "Akun",
      profile: "Profil publik",
      preferences: "Preferensi",
    },
    account: {
      title: "Akun",
      description: "Profil dan tindakan akun Anda.",
      managementTitle: "Manajemen akun",
      signOutTitle: "Keluar",
      signOutDescription: "Keluar dari akun Anda di perangkat ini.",
      deleteTitle: "Hapus akun",
      deleteDescription:
        "Hapus akun Anda dan semua data terkait secara permanen. Tindakan ini tidak dapat dibatalkan.",
      deleteAction: "Hapus akun",
      deleteConfirmTitle: "Hapus akun Anda?",
      deleteConfirmDescription:
        "Ini akan menghapus akun, lamaran, persiapan wawancara, dan data terkait secara permanen. Tindakan ini tidak dapat dibatalkan.",
      deleteConfirmAction: "Ya, hapus akun",
      deleteLoading: "Menghapus…",
      deleteError: "Tidak dapat menghapus akun Anda. Silakan coba lagi.",
    },
    preferences: {
      title: "Preferensi",
      description: "Bahasa dan tampilan untuk ruang kerja Anda.",
    },
    language: {
      title: "Bahasa",
      description: "Pilih bahasa untuk antarmuka.",
      label: "Bahasa tampilan",
    },
    theme: {
      title: "Tampilan",
      description: "Pilih terang, gelap, atau ikuti perangkat ini.",
      label: "Tema warna",
      light: "Terang",
      dark: "Gelap",
      system: "Sistem",
    },
    profile: {
      title: "Profil",
    },
    publicProfile: {
      title: "Profil publik",
      description:
        "Susun halaman yang bisa dibagikan dengan pengalaman, pendidikan, dan keahlian Anda. Tetap privat sampai Anda memublikasikan.",
      visibilityTitle: "Visibilitas",
      basicsTitle: "Dasar",
      linksTitle: "Tautan",
      featuredCvTitle: "CV unggulan",
      featuredCvHint:
        "Hanya CV dengan tautan berbagi aktif yang bisa ditampilkan di halaman publik.",
      featuredCvEmpty:
        "Aktifkan berbagi pada sebuah CV terlebih dahulu, lalu pilih di sini.",
      experienceTitle: "Pengalaman",
      educationTitle: "Pendidikan",
      skillsTitle: "Keahlian",
      usernameHint:
        "3–30 karakter. Hanya huruf kecil, angka, dan tanda hubung.",
      published: "Dipublikasikan",
      draft: "Draf",
      publishedHint: "Siapa pun dengan tautan Anda dapat melihat profil ini.",
      draftHint: "Hanya Anda yang dapat melihat profil ini sampai dipublikasikan.",
      publish: "Publikasikan",
      unpublish: "Batalkan publikasi",
      copyLink: "Salin tautan",
      copied: "Disalin",
      publishToShare:
        "Klik Publikasikan untuk menyimpan dan mengaktifkan tautan ini.",
      addLink: "Tambah tautan",
      addExperience: "Tambah pengalaman",
      addEducation: "Tambah pendidikan",
      remove: "Hapus",
      saving: "Menyimpan…",
      skillsHint: "Pisahkan keahlian dengan koma.",
      openPreview: "Buka halaman",
      previewEmptyHeadline: "Tambahkan headline untuk memperkenalkan diri",
      emptyLinks: "Belum ada tautan. Tambahkan portfolio, LinkedIn, atau GitHub.",
      emptyExperience:
        "Belum ada pengalaman. Tambahkan peran yang ingin tampil di halaman publik.",
      emptyEducation:
        "Belum ada pendidikan. Tambahkan sekolah atau program untuk ditampilkan.",
      fields: {
        username: "Nama pengguna",
        displayName: "Nama tampilan",
        headline: "Headline",
        bio: "Bio",
        avatarUrl: "URL avatar",
        jobTitle: "Jabatan",
        company: "Perusahaan",
        location: "Lokasi",
        startDate: "Mulai",
        endDate: "Selesai",
        description: "Deskripsi",
        school: "Sekolah",
        degree: "Gelar",
        skills: "Keahlian",
      },
      placeholders: {
        username: "nama-anda",
        displayName: "Nama Anda",
        headline: "Product designer · Frontend engineer",
        bio: "Ringkasan singkat tentang diri Anda dan yang sedang dicari.",
        avatarUrl: "https://…",
        linkLabel: "Label",
        linkUrl: "https://…",
        date: "2022",
        datePresent: "Sekarang",
        skills: "TypeScript, React, Product design",
      },
      errors: {
        usernameRequired:
          "Pilih nama pengguna minimal 3 karakter sebelum menyimpan.",
        usernameInvalid:
          "Nama pengguna hanya boleh huruf kecil, angka, dan tanda hubung (tidak di awal/akhir).",
        copyFailed: "Tidak dapat menyalin tautan. Coba lagi.",
        publishBeforeCopy: "Publikasikan profil sebelum menyalin tautan.",
      },
      toast: {
        saved: "Profil disimpan",
        savedPublished: "Tautan profil publik Anda sudah aktif.",
        savedDraft: "Disimpan sebagai draf privat.",
        saveError: "Tidak dapat menyimpan profil Anda.",
      },
    },
  },
  sidebar: {
    search: {
      label: "Cari",
      placeholder: "Cari",
    },
  },
  nav: {
    dashboard: {
      label: "Dashboard",
      shortLabel: "Beranda",
      description: "Ringkasan pencarian kerja Anda",
    },
    applications: {
      label: "Lamaran",
      shortLabel: "Lamaran",
      description: "Lacak setiap posisi yang Anda lamar",
    },
    calendar: {
      label: "Kalender",
      shortLabel: "Kalender",
      description: "Wawancara dan pengingat",
    },
    analytics: {
      label: "Analytics",
      shortLabel: "Stats",
      description: "Funnel, hasil, dan yang konversi",
    },
    cv: {
      label: "Resume",
      shortLabel: "Resume",
      description: "Buat resume seperti dokumen",
    },
    prep: {
      label: "Answer bank",
      shortLabel: "Answers",
      description: "Jawaban wawancara yang dapat digunakan ulang",
    },
    settings: {
      label: "Pengaturan",
      shortLabel: "Pengaturan",
      description: "Preferensi dan akun",
    },
    admin: {
      label: "Admin",
      shortLabel: "Admin",
      description: "Penggunaan produk di semua akun",
    },
    more: {
      label: "Lainnya",
      shortLabel: "Lainnya",
      sheetTitle: "Lainnya",
      sheetDescription: "Resume, jawaban wawancara, dan statistik pencarian",
    },
  },
  pages: {
    dashboard: {
      title: "Dashboard",
      description: "Pencarian kerja Anda dalam satu pandangan.",
      primaryAction: "Tambah lamaran",
      primaryActionAria: "Tambah lamaran kerja baru",
      emptyTitle: "Belum ada lamaran",
      emptyDescription:
        "Mulai lacak pencarian kerja Anda dengan menambahkan lamaran pertama.",
    },
    applications: {
      title: "Lamaran",
      description: "Kelola dan atur setiap posisi yang Anda kejar.",
      primaryAction: "Lamaran baru",
      primaryActionAria: "Buat lamaran kerja baru",
      emptyTitle: "Pipeline Anda kosong",
      emptyDescription: "Tambahkan lamaran untuk melihat status dan catatan di sini.",
    },
    calendar: {
      title: "Kalender",
      description: "Wawancara, panggilan, dan pengingat mendatang.",
      primaryAction: "Jadwalkan acara",
      primaryActionAria: "Jadwalkan acara kalender baru",
      emptyTitle: "Tidak ada jadwal",
      emptyDescription:
        "Tambahkan wawancara dan pengingat agar tetap on track.",
    },
    analytics: {
      title: "Analytics",
      description: "Funnel, hasil, wawancara, dan channel yang konversi.",
      primaryAction: "Lihat lamaran",
      primaryActionAria: "Lihat semua lamaran",
      emptyTitle: "Data belum cukup",
      emptyDescription:
        "Analytics akan terisi setelah Anda mulai melacak lamaran.",
    },
    cv: {
      title: "Resume",
      description: "Tulis dan format resume seperti dokumen.",
      primaryAction: "CV baru",
      primaryActionAria: "Buat CV baru",
      emptyTitle: "Belum ada CV",
      emptyDescription:
        "Buat CV dan edit seperti dokumen — toolbar, formatting, dan autosave.",
    },
    prep: {
      title: "Answer bank",
      description:
        "Buat perpustakaan Q&A wawancara Anda sendiri. Tambah pertanyaan custom atau mulai dari template.",
      primaryAction: "Tambah pertanyaan",
      primaryActionAria: "Tambah pertanyaan wawancara baru",
      emptyTitle: "Belum ada pertanyaan",
      emptyDescription:
        "Tambahkan pertanyaan untuk mulai menyusun jawaban yang bisa dipakai ulang saat wawancara.",
    },
    settings: {
      title: "Pengaturan",
      description: "Sesuaikan ruang kerja dan preferensi notifikasi Anda.",
      primaryAction: "Simpan perubahan",
      primaryActionAria: "Simpan perubahan pengaturan",
      emptyTitle: "Konfigurasi ruang kerja Anda",
      emptyDescription: "Profil dan preferensi segera hadir.",
    },
    admin: {
      title: "Admin",
      description: "Siapa yang memakai Jobmetry, dan akun mana yang sudah mencatat lamaran.",
      primaryAction: "Muat ulang",
      primaryActionAria: "Muat ulang metrik admin",
      emptyTitle: "Belum ada penggunaan",
      emptyDescription:
        "Metrik muncul setelah orang masuk dan mencatat lamaran.",
    },
  },
  applications: {
    status: {
      wishlist: "Wishlist",
      preparing: "Preparing",
      applied: "Applied",
      screening: "Screening",
      assessment: "Assessment",
      interviewing: "Interviewing",
      waiting: "Waiting",
      offer: "Offer",
      accepted: "Accepted",
      rejected: "Rejected",
      ghosted: "Ghosted",
      withdrawn: "Withdrawn",
      archived: "Archived",
    },
    workplace: {
      remote: "Remote",
      hybrid: "Hybrid",
      onsite: "Onsite",
    },
    employment: {
      full_time: "Full time",
      part_time: "Part time",
      contract: "Kontrak",
      internship: "Magang",
      freelance: "Freelance",
      temporary: "Temporary",
    },
    quickAdd: {
      company: "Perusahaan",
      role: "Posisi",
      status: "Status",
      appliedDate: "Tanggal melamar",
      jobUrl: "URL lowongan",
      submit: "Tambah lamaran",
      saving: "Menambahkan…",
      cancel: "Batal",
      fullForm: "More fields",
    },
    form: {
      cv: "Resume",
      cvNone: "Tidak ada resume",
      cvEmptyHint: "Belum ada resume.",
      cvCreateLink: "Buat sekarang",
    },
    delete: "Hapus",
    archive: "Arsipkan",
    archiveAll: "Arsipkan semua",
    archiveAllAria: "Arsipkan semua {count} lamaran yang belum diarsipkan",
    selectedCount: "{count} dipilih",
    archivableCount: "{count} siap diarsipkan",
    clearSelection: "Batal pilih",
    deleteConfirmTitle: "Hapus {count} lamaran?",
    deleteConfirmDescription: "Tindakan ini tidak dapat dibatalkan.",
    archiveAllConfirmTitle: "Arsipkan semua {count} lamaran?",
    archiveAllConfirmDescription:
      "Lamaran yang belum diarsipkan akan dipindahkan ke arsip. Statusnya bisa diubah lagi nanti.",
    archiveConfirmTitle: "Arsipkan {count} lamaran?",
    archiveConfirmDescription:
      "Lamaran yang dipilih akan dipindahkan ke arsip. Statusnya bisa diubah lagi nanti.",
    toast: {
      created: "Lamaran ditambahkan",
      createdDescription: "Posisi ini sekarang ada di pipeline Anda.",
      updated: "Lamaran diperbarui",
      updatedDescription: "Perubahan Anda telah disimpan.",
      bulkAdded: "Lamaran ditambahkan",
      bulkAddedDescription: "Mengarahkan ke daftar lamaran…",
      imported: "Lamaran diimpor",
      importedDescription: "Mengarahkan ke daftar lamaran…",
      archived: "Lamaran diarsipkan",
      deleted: "Lamaran dihapus",
      statusUpdated: "Status diperbarui",
      statusUpdatedDescription: "Lamaran telah dipindahkan.",
      validationError: "Perbaiki kolom yang ditandai.",
      genericError: "Terjadi kesalahan. Silakan coba lagi.",
    },
    bulkAdd: {
      pageTitle: "Bulk add applications",
      pageDescription:
        "Tambahkan banyak lamaran secara manual atau impor dari file CSV.",
      title: "Tambah manual",
      description:
        "Isi beberapa lamaran sekaligus. Baris kosong akan diabaikan.",
      addRow: "Tambah baris",
      removeRow: "Hapus baris {number}",
      rowLabel: "Baris {number}",
      submit: "Tambah {count} lamaran",
      saving: "Menambahkan…",
      noRows: "Masukkan minimal satu lamaran dengan perusahaan dan posisi.",
      fixErrors: "Perbaiki kolom yang ditandai sebelum mengirim.",
    },
    import: {
      pageTitle: "Import applications",
      pageDescription: "Unggah file CSV untuk menambahkan banyak lamaran sekaligus.",
      singleAdd: "Tambah satu",
      howItWorksTitle: "Import dari CSV",
      howItWorksDescription:
        "Unduh template, isi lamaran Anda, lalu unggah CSV. Baris dengan kesalahan validasi akan dilewati.",
      downloadTemplate: "Unduh template CSV",
      fileLabel: "File CSV",
      chooseFile: "Pilih file",
      invalidFileType: "Harap unggah file .csv.",
      columnsTitle: "Kolom yang didukung",
      requiredColumns: "Wajib: {columns}",
      optionalColumns:
        "Opsional: current_status, job_url, location, workplace_type, employment_type, source, applied_date, salary_minimum, salary_maximum, salary_currency, priority, job_description, notes",
      previewTitle: "Pratinjau",
      previewDescription:
        "{total} baris ditemukan — {valid} valid, {invalid} dengan kesalahan",
      row: "Baris",
      validation: "Validasi",
      importValid: "Import {count} lamaran",
      importing: "Mengimpor…",
      importedCount: "Berhasil mengimpor {count} lamaran.",
      failedCount: "{count} baris gagal diimpor.",
      importFailed: "Gagal mengimpor lamaran.",
      backToApplications: "Kembali ke lamaran",
      importCsv: "Bulk add",
      importCsvAria: "Tambahkan banyak lamaran sekaligus",
    },
    sort: {
      appliedDate: "Tanggal melamar",
      company: "Perusahaan",
      status: "Status",
      updatedAt: "Terakhir diperbarui",
    },
    table: {
      company: "Perusahaan",
      position: "Posisi",
      status: "Status saat ini",
      applied: "Tanggal melamar",
      location: "Lokasi",
      workplaceType: "Tipe tempat kerja",
      source: "Sumber",
      priority: "Prioritas",
      next: "Aktivitas berikutnya",
      updatedAt: "Terakhir diperbarui",
    },
    filters: {
      title: "Filter",
      sheetDescription:
        "Persempit lamaran berdasarkan status, sumber, tipe kerja, atau prioritas.",
      noneActive: "Tidak ada",
      done: "Selesai",
      allStatuses: "Semua status",
      active: "Aktif",
      allSources: "Semua sumber",
      allWorkplaceTypes: "Semua tipe kerja",
      notSet: "Belum diatur",
      allPriorities: "Semua prioritas",
      filterByStatus: "Filter berdasarkan status",
      filterBySource: "Filter berdasarkan sumber",
      filterByWorkplace: "Filter berdasarkan tipe tempat kerja",
      filterByPriority: "Filter berdasarkan prioritas",
      resetFilters: "Atur ulang filter",
    },
    followUp: {
      open: "Template follow up",
      title: "Template follow up",
      description:
        "Pilih kategori, pilih nada pesan, edit draf, lalu salin ke email Anda.",
      editHint: "Edit sesuai kebutuhan, lalu salin ke email Anda.",
      subject: "Subjek",
      body: "Pesan",
      copyBody: "Salin pesan",
      copyAll: "Salin semua",
      copied: "Disalin",
      back: "Kembali",
      placeholders: {
        recruiterName: "[Nama Recruiter]",
        interviewDate: "[Tanggal Interview]",
      },
      categories: {
        follow_up_application: {
          title: "Follow up lamaran",
          description: "Tanyakan status setelah melamar tanpa kabar",
        },
        thank_recruiter: {
          title: "Ucapan terima kasih",
          description: "Kirim apresiasi setelah percakapan atau interview",
        },
        ask_interview_result: {
          title: "Tanya hasil interview",
          description: "Tanyakan dengan sopan keputusan atau langkah berikutnya",
        },
        reschedule_interview: {
          title: "Reschedule interview",
          description: "Minta jadwal ulang untuk interview yang sudah dijadwalkan",
        },
        request_deadline_extension: {
          title: "Minta perpanjangan tenggat",
          description: "Minta tambahan waktu untuk tugas atau respons offer",
        },
        negotiate_offer: {
          title: "Negosiasi offer",
          description: "Mulai diskusi konstruktif terkait penawaran",
        },
        decline_offer: {
          title: "Tolak offer",
          description: "Tolak penawaran dengan sopan dan penuh apresiasi",
        },
      },
      templates: {
        follow_up_application_polite: {
          title: "Check in sopan",
          description: "Tanyakan status dengan nada hangat dan profesional",
          subject:
            "Menindaklanjuti lamaran saya untuk posisi {position} di {company}",
          body: `Yth. {recruiterName},

Semoga Bapak/Ibu dalam keadaan baik. Saya baru saja melamar untuk posisi {position} di {company} dan ingin menindaklanjuti status lamaran saya.

Saya tetap sangat tertarik dengan kesempatan ini dan akan sangat menghargai jika ada kabar terkait timeline proses rekrutmen.

Terima kasih atas waktu dan perhatiannya.

Hormat saya,
{userName}`,
        },
        follow_up_application_brief: {
          title: "Singkat dan langsung",
          description: "Follow up ringkas tanpa detail tambahan",
          subject: "Follow up singkat untuk posisi {position} di {company}",
          body: `Yth. {recruiterName},

Saya ingin menindaklanjuti lamaran saya untuk posisi {position} di {company}.

Saya tetap tertarik dan akan menghargai kabar apa pun bila sudah ada.

Terima kasih,
{userName}`,
        },
        follow_up_application_value_add: {
          title: "Dengan update tambahan",
          description: "Follow up sambil menambahkan kabar relevan",
          subject: "Update dan follow up untuk posisi {position} di {company}",
          body: `Yth. {recruiterName},

Semoga Bapak/Ibu dalam keadaan baik. Saya melamar untuk posisi {position} di {company} dan ingin menindaklanjuti sekaligus menyampaikan update singkat.

Sejak melamar, saya [update relevan singkat, proyek, atau pencapaian]. Saya tetap antusias dengan kesempatan ini dan merasa latar belakang saya selaras dengan kebutuhan tim.

Saya akan menghargai kabar terkait prosesnya bila sudah ada.

Hormat saya,
{userName}`,
        },
        thank_recruiter_after_interview: {
          title: "Setelah interview",
          description: "Ucapan terima kasih lengkap setelah interview formal",
          subject:
            "Terima kasih atas kesempatan interview untuk posisi {position} di {company}",
          body: `Yth. {recruiterName},

Terima kasih banyak atas waktu untuk interview posisi {position} di {company} pada {interviewDate}.

Saya senang bisa mengenal lebih jauh tentang tim dan kesempatan ini. Percakapan kita semakin memperkuat minat saya untuk bergabung di {company}.

Mohon kabari saya jika ada informasi tambahan yang dibutuhkan. Saya menantikan kabar terkait langkah selanjutnya.

Hormat saya,
{userName}`,
        },
        thank_recruiter_after_screening: {
          title: "Setelah screening call",
          description: "Catatan hangat setelah screening awal dengan recruiter",
          subject:
            "Terima kasih atas percakapan tentang posisi {position} di {company}",
          body: `Yth. {recruiterName},

Terima kasih atas kesempatan berbicara hari ini tentang posisi {position} di {company}.

Saya menghargai penjelasan tentang peran dan proses rekrutmennya. Percakapan kita membuat saya semakin tertarik, dan saya siap melanjutkan ke tahap berikutnya.

Silakan hubungi saya jika masih ada yang dibutuhkan.

Hormat saya,
{userName}`,
        },
        thank_recruiter_quick: {
          title: "Terima kasih singkat",
          description: "Apresiasi ringkas",
          subject: "Terima kasih atas waktunya hari ini",
          body: `Yth. {recruiterName},

Terima kasih atas waktu Bapak/Ibu hari ini untuk membahas posisi {position} di {company}. Saya menikmati percakapannya dan tetap antusias dengan kesempatan ini.

Saya menantikan langkah selanjutnya.

Hormat saya,
{userName}`,
        },
        ask_interview_result_polite: {
          title: "Tanya status dengan sopan",
          description: "Check in lembut terkait keputusan",
          subject:
            "Menanyakan kabar terkait posisi {position} di {company}",
          body: `Yth. {recruiterName},

Semoga Bapak/Ibu dalam keadaan baik. Saya ingin menindaklanjuti interview untuk posisi {position} di {company} pada {interviewDate}.

Saya tetap antusias dengan kesempatan ini dan akan sangat menghargai kabar terkait keputusan atau langkah selanjutnya bila sudah ada.

Terima kasih sekali lagi atas waktunya.

Hormat saya,
{userName}`,
        },
        ask_interview_result_timeline: {
          title: "Tanya timeline",
          description: "Fokus menanyakan perkiraan waktu keputusan",
          subject:
            "Pertanyaan singkat terkait timeline posisi {position} di {company}",
          body: `Yth. {recruiterName},

Semoga Bapak/Ibu dalam keadaan baik. Setelah interview untuk posisi {position} di {company} pada {interviewDate}, saya ingin menanyakan apakah ada update timeline untuk langkah selanjutnya.

Saya tetap sangat tertarik dan siap memberikan informasi tambahan jika dibutuhkan.

Terima kasih atas kabarnya bila sudah ada.

Hormat saya,
{userName}`,
        },
        ask_interview_result_brief: {
          title: "Check in singkat",
          description: "Ringkas dan tidak mendesak",
          subject: "Follow up interview {position} di {company}",
          body: `Yth. {recruiterName},

Saya ingin menindaklanjuti secara singkat interview posisi {position} di {company} pada {interviewDate}.

Saya tetap tertarik dan akan menghargai kabar bila sudah tersedia.

Terima kasih,
{userName}`,
        },
        reschedule_interview_conflict: {
          title: "Bentrok jadwal",
          description: "Minta jadwal baru karena konflik waktu",
          subject:
            "Permohonan penjadwalan ulang interview untuk posisi {position} di {company}",
          body: `Yth. {recruiterName},

Saya menantikan interview untuk posisi {position} di {company} yang dijadwalkan pada {interviewDate}.

Sayangnya, saya memiliki bentrok jadwal pada waktu tersebut dan ingin memohon penjadwalan ulang. Saya fleksibel dan siap menyesuaikan dengan waktu yang paling nyaman bagi Bapak/Ibu dan tim.

Mohon kabari beberapa opsi waktu alternatif, dan saya akan segera mengonfirmasi.

Terima kasih atas pengertiannya.

Hormat saya,
{userName}`,
        },
        reschedule_interview_travel: {
          title: "Perjalanan atau logistik",
          description: "Reschedule karena perjalanan atau kendala logistik",
          subject:
            "Permohonan reschedule interview untuk posisi {position} di {company}",
          body: `Yth. {recruiterName},

Terima kasih sudah menjadwalkan interview untuk posisi {position} di {company} pada {interviewDate}.

Karena kendala perjalanan dan logistik, saya tidak dapat hadir pada waktu tersebut dan ingin meminta slot baru. Saya tersedia pada [usulkan 2 atau 3 opsi], dan juga terbuka untuk waktu lain yang lebih sesuai bagi tim.

Mohon maaf atas ketidaknyamanannya, dan terima kasih atas bantuannya.

Hormat saya,
{userName}`,
        },
        reschedule_interview_flexible: {
          title: "Tawarkan beberapa opsi",
          description: "Minta pindah jadwal sambil memberi ketersediaan",
          subject:
            "Update ketersediaan interview {position} di {company}",
          body: `Yth. {recruiterName},

Saya menulis terkait interview untuk posisi {position} di {company} yang dijadwalkan pada {interviewDate}.

Apakah memungkinkan untuk memindahkannya ke waktu lain? Saya tersedia pada [opsi 1], [opsi 2], dan [opsi 3], dan juga dapat menyesuaikan dengan jadwal interviewer.

Terima kasih atas pertimbangannya.

Hormat saya,
{userName}`,
        },
        request_deadline_extension_assignment: {
          title: "Untuk assignment",
          description: "Minta tambahan waktu untuk take home atau tugas",
          subject:
            "Permohonan perpanjangan singkat untuk assignment posisi {position}",
          body: `Yth. {recruiterName},

Terima kasih atas kesempatan untuk melanjutkan proses posisi {position} di {company}.

Saya ingin memohon sedikit perpanjangan tenggat assignment. Saya ingin mengirimkan hasil yang dipikirkan dengan baik, dan sedikit waktu tambahan akan sangat membantu.

Mohon kabari jika tenggat baru memungkinkan. Saya menghargai fleksibilitas Bapak/Ibu.

Hormat saya,
{userName}`,
        },
        request_deadline_extension_offer: {
          title: "Untuk respons offer",
          description: "Minta waktu sebelum menerima atau menolak offer",
          subject:
            "Permohonan tambahan waktu untuk merespons offer dari {company}",
          body: `Yth. {recruiterName},

Terima kasih sekali lagi atas penawaran untuk posisi {position} di {company}. Saya sangat menghargai kesempatan ini dan sedang mempertimbangkannya dengan serius.

Saya ingin memohon sedikit perpanjangan tenggat respons agar saya dapat meninjau detailnya dengan cermat dan mengambil keputusan yang tepat.

Mohon kabari jika hal itu memungkinkan. Terima kasih atas pengertiannya.

Hormat saya,
{userName}`,
        },
        request_deadline_extension_brief: {
          title: "Permohonan singkat",
          description: "Minta beberapa hari tambahan secara ringkas",
          subject:
            "Permohonan perpanjangan singkat untuk posisi {position} di {company}",
          body: `Yth. {recruiterName},

Bolehkah saya memohon sedikit perpanjangan tenggat terkait posisi {position} di {company}?

Beberapa hari tambahan akan membantu saya memberikan respons terbaik. Terima kasih atas pertimbangannya.

Hormat saya,
{userName}`,
        },
        negotiate_offer_call: {
          title: "Minta call",
          description: "Mulai negosiasi dengan meminta percakapan",
          subject: "Terkait penawaran posisi {position} di {company}",
          body: `Yth. {recruiterName},

Terima kasih sekali lagi atas penawaran untuk posisi {position} di {company}. Saya antusias dengan kesempatan ini dan berterima kasih atas kepercayaan tim.

Sebelum mengonfirmasi, saya ingin mendiskusikan beberapa detail paket agar selaras dengan lingkup peran dan pengalaman saya. Saya yakin kita bisa menemukan kesepakatan yang baik bagi kedua belah pihak.

Apakah Bapak/Ibu bersedia untuk brief call minggu ini? Saya fleksibel terkait waktunya.

Terima kasih atas pertimbangannya.

Hormat saya,
{userName}`,
        },
        negotiate_offer_written: {
          title: "Counter tertulis",
          description: "Sampaikan counter proposal secara jelas",
          subject: "Diskusi penawaran posisi {position} di {company}",
          body: `Yth. {recruiterName},

Terima kasih atas penawaran untuk posisi {position} di {company}. Saya antusias untuk bergabung dengan tim dan menghargai waktu yang sudah diberikan sepanjang proses.

Berdasarkan lingkup peran dan pengalaman saya, saya ingin mengusulkan [permintaan spesifik, misalnya gaji pokok, signing bonus, atau fleksibilitas remote]. Saya percaya ini akan menjadi fondasi yang kuat untuk memulai dengan baik.

Saya siap mendiskusikan lebih lanjut dan tetap fleksibel bila dibutuhkan. Terima kasih sekali lagi atas kesempatannya.

Hormat saya,
{userName}`,
        },
        negotiate_offer_total_comp: {
          title: "Fokus total compensation",
          description: "Diskusikan paket keseluruhan, bukan hanya gaji pokok",
          subject:
            "Follow up terkait total compensation posisi {position} di {company}",
          body: `Yth. {recruiterName},

Terima kasih sudah membagikan penawaran untuk posisi {position} di {company}. Saya antusias dengan kesempatan untuk berkontribusi dan ingin memastikan kita sampai pada paket yang baik bagi kedua belah pihak.

Saya ingin mendiskusikan total compensation secara keseluruhan, termasuk [gaji, bonus, equity, benefit, atau tanggal mulai]. Tujuan saya adalah hasil yang seimbang dan mencerminkan peran tersebut.

Apakah Bapak/Ibu terbuka untuk melanjutkan diskusi?

Hormat saya,
{userName}`,
        },
        decline_offer_grateful: {
          title: "Penolakan dengan apresiasi",
          description: "Tolak dengan hangat dan penuh rasa hormat",
          subject: "Terkait penawaran posisi {position} di {company}",
          body: `Yth. {recruiterName},

Terima kasih banyak atas penawaran posisi {position} di {company}. Saya sangat menghargai waktu Bapak/Ibu dan tim sepanjang proses ini.

Setelah pertimbangan matang, dengan berat hati saya memutuskan untuk tidak menerima penawaran ini. Keputusan ini tidak mudah, dan saya sangat menghormati {company} beserta karya yang sedang dikerjakan.

Saya doakan kesuksesan untuk Bapak/Ibu dan tim, dan berharap jalur kita bisa bertemu lagi di masa depan.

Hormat saya,
{userName}`,
        },
        decline_offer_another_role: {
          title: "Menerima peran lain",
          description: "Tolak karena menerima kesempatan berbeda",
          subject: "Update terkait penawaran posisi {position} di {company}",
          body: `Yth. {recruiterName},

Terima kasih sekali lagi atas penawaran untuk posisi {position} di {company} dan atas dukungan sepanjang proses.

Saya ingin menyampaikan bahwa saya telah menerima kesempatan lain sehingga perlu menolak penawaran ini. Saya sangat menghargai kesempatan mengenal tim dan mempelajari lebih jauh tentang {company}.

Saya doakan kesuksesan untuk semua, dan berharap kita tetap bisa terhubung.

Hormat saya,
{userName}`,
        },
        decline_offer_brief: {
          title: "Penolakan singkat",
          description: "Ringkas dan profesional",
          subject: "Keputusan terkait offer {position} di {company}",
          body: `Yth. {recruiterName},

Terima kasih atas penawaran untuk posisi {position} di {company}. Setelah pertimbangan matang, saya memutuskan untuk tidak menerima.

Saya menghargai waktunya dan mendoakan yang terbaik untuk tim.

Hormat saya,
{userName}`,
        },
      },
    },
  },
  interviews: {
    stageType: {
      recruiter_screening: "Recruiter screening",
      hiring_manager: "Hiring manager interview",
      technical: "Skills interview",
      live_coding: "Live exercise",
      take_home: "Take-home assignment",
      system_design: "Case study",
      culture_fit: "Culture fit",
      final: "Final interview",
      offer_discussion: "Offer discussion",
      custom: "Custom",
    },
    status: {
      pending: "Pending",
      scheduled: "Scheduled",
      completed: "Completed",
      passed: "Passed",
      failed: "Failed",
      cancelled: "Cancelled",
    },
    format: {
      phone: "Telepon",
      video: "Video call",
      in_person: "Tatap muka",
      async: "Async assignment",
      hybrid: "Hybrid",
    },
    notScheduled: "Belum dijadwalkan",
    prepareFor: "Persiapkan untuk {name}",
    toast: {
      stageCreated: "Tahap ditambahkan",
      stageCreatedDescription: "Tahap wawancara sekarang ada di timeline Anda.",
      stageUpdated: "Tahap diperbarui",
      stageUpdatedDescription: "Perubahan Anda telah disimpan.",
      stageDeleted: "Tahap dihapus",
      statusUpdated: "Status tahap diperbarui",
      stagesReordered: "Urutan tahap diperbarui",
      reminderCreated: "Pengingat dijadwalkan",
      reminderCreatedDescription: "Anda akan diingatkan sebelum wawancara.",
      genericError: "Terjadi kesalahan. Silakan coba lagi.",
    },
  },
  calendar: {
    controls: {
      today: "Hari ini",
      previousMonth: "Bulan sebelumnya",
      nextMonth: "Bulan berikutnya",
    },
    legend: {
      interviews: "Wawancara",
      reminders: "Pengingat",
    },
    schedule: {
      title: "Jadwal",
      count: "{count} acara bulan ini",
      empty: "Tidak ada jadwal bulan ini.",
      emptyDescription: "Wawancara dan pengingat akan muncul di sini.",
    },
    event: {
      details: "Detail acara",
      daySchedule: "Jadwal hari ini",
      followUp: "Follow up: {name}",
      forStage: "Untuk {name}",
      more: "+{count} lagi",
      openDayAria: "Buka jadwal untuk {date}",
      noEventsThatDay: "Tidak ada jadwal di hari ini.",
      prepare: "Persiapkan",
      joinMeeting: "Gabung rapat",
      viewApplication: "Lihat lamaran",
      closeAria: "Tutup",
    },
  },
  analytics: {
    presets: {
      "30d": "30 hari terakhir",
      "90d": "90 hari terakhir",
      "365d": "12 bulan terakhir",
      all: "Semua waktu",
      custom: "Custom range",
    },
    dateFilter: {
      ariaLabel: "Rentang tanggal analytics",
      title: "Rentang tanggal",
      preset: "Preset",
      from: "Dari",
      to: "Sampai",
    },
    sections: {
      funnel: "Funnel & waktu",
      outcomes: "Hasil",
      interviews: "Kesehatan wawancara",
    },
    view: {
      noApplicationsInRange: "Tidak ada lamaran dalam rentang ini",
      noApplicationsInRangeDescription:
        "Perlebar rentang tanggal atau tambahkan tanggal melamar.",
      submittedInRangeOne: "{count} lamaran terkirim dalam rentang",
      submittedInRangeMany: "{count} lamaran terkirim dalam rentang",
      minSampleHint: "Tingkat membutuhkan minimal 3 lamaran.",
      metricDefinitions: "Definisi metrik",
      defaultDrawerTitle: "Lamaran",
    },
    metrics: {
      responseRate: {
        label: "Response rate",
        definition:
          "Lamaran yang mendapat balasan apa pun, termasuk penolakan.",
        definitionLong:
          "Proporsi lamaran yang mendapat balasan apa pun, termasuk penolakan.",
      },
      interviewRate: {
        label: "Interview rate",
        definition: "Lamaran dengan balasan yang mencapai wawancara.",
        definitionLong:
          "Proporsi lamaran dengan balasan yang mencapai wawancara.",
      },
      offerRate: {
        label: "Offer rate",
        definition: "Lamaran dalam wawancara yang mencapai offer.",
        definitionLong:
          "Proporsi lamaran dalam wawancara yang mencapai offer.",
      },
      averageResponseTime: {
        label: "Waktu respons",
        definition: "Hari dari melamar hingga pembaruan status terakhir.",
        definitionLong:
          "Rata-rata hari dari melamar hingga pembaruan status terakhir.",
      },
      averageHiringDuration: {
        label: "Durasi rekrutmen",
        definition: "Hari dari melamar hingga hasil akhir.",
        definitionLong: "Rata-rata hari dari melamar hingga hasil akhir.",
      },
      winRate: {
        label: "Win rate",
        definition: "Lamaran yang berakhir dengan offer diterima.",
        definitionLong:
          "Proporsi lamaran terkirim yang berakhir dengan offer diterima.",
      },
      ghostRate: {
        label: "Ghost rate",
        definition: "Lamaran yang ditandai ghosted.",
        definitionLong: "Proporsi lamaran terkirim yang ditandai ghosted.",
      },
      withdrawRate: {
        label: "Withdraw rate",
        definition: "Lamaran yang Anda tarik.",
        definitionLong: "Proporsi lamaran terkirim yang Anda tarik.",
      },
      offerAcceptanceRate: {
        label: "Penerimaan offer",
        definition: "Offer yang Anda terima.",
        definitionLong: "Proporsi offer yang Anda terima.",
      },
      timeToFirstInterview: {
        label: "Waktu ke wawancara",
        definition: "Hari dari melamar ke tahap wawancara pertama.",
        definitionLong:
          "Rata-rata hari dari melamar ke tanggal tahap wawancara pertama.",
      },
      interviewPassRate: {
        label: "Pass rate wawancara",
        definition: "Tahap wawancara lulus vs gagal.",
        definitionLong:
          "Proporsi tahap wawancara dengan hasil lulus/gagal yang lulus.",
      },
    },
    periodComparison: {
      title: "Vs periode sebelumnya",
      vsPrevious: "Dibandingkan dengan {from} – {to} ({count} lamaran)",
      up: "+{value} pp",
      down: "−{value} pp",
      flat: "Tidak berubah",
    },
    cards: {
      needApplications: "Butuh {min}+ lamaran (n={count})",
      needRecords: "Butuh {min}+ catatan (n={count})",
      numeratorOfDenominator: "{numerator} dari {denominator}",
      basedOnOne: "Berdasarkan {count} lamaran",
      basedOnMany: "Berdasarkan {count} lamaran",
      inspectAria: "{label}: {value}. {detail}. Lihat lamaran.",
    },
    charts: {
      overTime: {
        title: "Lamaran dari waktu ke waktu",
        description: "Lamaran per tanggal dalam rentang ini",
        empty: "Tidak ada lamaran terkirim dalam rentang tanggal ini.",
        srLabel:
          "Diagram batang lamaran terkirim dari waktu ke waktu. Total {total} lamaran.",
        barAriaOne: "{label}: {count} lamaran",
        barAriaMany: "{label}: {count} lamaran",
        inspectTitle: "Lamaran pada {label}",
        footerOne:
          "{total} pengiriman dalam rentang. Pilih batang untuk melihat lamaran.",
        footerMany:
          "{total} pengiriman dalam rentang. Pilih batang untuk melihat lamaran.",
      },
      bySource: {
        title: "Lamaran berdasarkan sumber",
        empty: "Tidak ada data sumber untuk rentang tanggal ini.",
        rowAria: "{label}: {count} lamaran",
        srApplications: " lamaran",
        inspectTitle: "Lamaran dari {label}",
      },
      conversion: {
        title: "Tingkat konversi berdasarkan sumber",
        empty: "Tidak ada data sumber untuk rentang tanggal ini.",
        source: "Sumber",
        applications: "Lamaran",
        responseRate: "Response rate",
        interviewRate: "Interview rate",
        sampleTooSmall: "Ukuran sampel terlalu kecil (n={count})",
        insufficientData: "Data tidak cukup, {count} lamaran",
        responseRateAria: "Response rate {label} {rate}",
        inspectTitle: "Lamaran dari {label}",
        inspectDescription:
          "Lamaran yang dihitung untuk tingkat respons sumber ini.",
        responsesTitle: "Respons {label}",
        responsesDescription:
          "{numerator} dari {denominator} lamaran menerima respons.",
        interviewsTitle: "Wawancara {label}",
        interviewsDescription:
          "{numerator} dari {denominator} respons mencapai wawancara.",
      },
      rejections: {
        title: "Penolakan berdasarkan tahap",
        empty: "Tidak ada penolakan tercatat dalam rentang tanggal ini.",
        rowAria: "{label}: {count} penolakan",
        srRejections: " penolakan",
      },
      status: {
        title: "Distribusi status",
        empty: "Tidak ada data status untuk rentang tanggal ini.",
        rowAria: "{label}: {count} lamaran ({share}%)",
        inspectTitle: "Lamaran {label}",
      },
      byWorkplace: {
        title: "Konversi berdasarkan tempat kerja",
        empty: "Tidak ada data tempat kerja untuk rentang tanggal ini.",
        dimension: "Tempat kerja",
      },
      byEmployment: {
        title: "Konversi berdasarkan tipe pekerjaan",
        empty: "Tidak ada data tipe pekerjaan untuk rentang tanggal ini.",
        dimension: "Tipe pekerjaan",
      },
      byCompany: {
        title: "Perusahaan teratas",
        empty: "Tidak ada data perusahaan untuk rentang tanggal ini.",
        dimension: "Perusahaan",
      },
      interviewStages: {
        title: "Tahap wawancara",
        empty: "Tidak ada tahap wawancara dalam rentang tanggal ini.",
        stage: "Tahap",
        count: "Lamaran",
        passRate: "Pass rate",
        passedTitle: "Lulus {label}",
        passedDescription:
          "{numerator} dari {denominator} tahap dengan keputusan lulus.",
      },
      interviewFormats: {
        title: "Format wawancara",
        empty: "Tidak ada data format wawancara dalam rentang tanggal ini.",
        rowAria: "{label}: {count} lamaran",
        inspectTitle: "Wawancara {label}",
      },
      roleWorkplace: {
        title: "Lamaran berdasarkan peran dan tipe tempat kerja",
        empty: "Tidak ada data peran atau tempat kerja dalam rentang tanggal ini.",
        role: "Peran",
        workplace: "Tempat kerja",
        count: "Jumlah",
        rowAria: "{count} lamaran untuk {role}, {workplace}",
        inspectTitle: "{role} · {workplace}",
        showingTop:
          "Menampilkan {shown} teratas dari {total} kombinasi peran/tempat kerja.",
      },
    },
    rejections: {
      applicationReview: {
        label: "Tinjauan lamaran",
        description:
          "Ditolak sebelum tahap wawancara apa pun dicatat.",
      },
      interviewStage: {
        label: "Tahap wawancara",
        description: "Ditolak selama atau setelah tahap wawancara.",
      },
      afterInterview: {
        label: "Setelah wawancara",
        description:
          "Ditolak setelah lulus setidaknya satu tahap wawancara.",
      },
    },
    drawer: {
      applicationOne: "{count} lamaran",
      applicationMany: "{count} lamaran",
      closeAria: "Tutup daftar lamaran",
      empty:
        "Tidak ada lamaran yang cocok dengan metrik ini dalam rentang tanggal yang dipilih.",
    },
    errors: {
      loadFailed: "Gagal memuat analitik",
      loadFailedDescription:
        "Terjadi kesalahan saat memuat analitik Anda.",
    },
    unknownSource: "Tidak diketahui",
    untitledRole: "Peran tanpa judul",
  },
  time: {
    justNow: "Baru saja",
    startingNow: "Dimulai sekarang",
    inOneMinute: "Dalam 1 menit",
    inMinutes: "Dalam {count} menit",
    oneMinuteAgo: "1 menit yang lalu",
    minutesAgo: "{count} menit yang lalu",
    inOneHour: "Dalam 1 jam",
    inHours: "Dalam {count} jam",
    oneHourAgo: "1 jam yang lalu",
    hoursAgo: "{count} jam yang lalu",
    tomorrow: "Besok",
    inDays: "Dalam {count} hari",
    yesterday: "Kemarin",
    daysAgo: "{count} hari yang lalu",
  },
  auth: {
    signIn: "Masuk",
    signInDescription:
      "Lamaran, wawancara, dan pengingat Anda dalam satu tempat.",
    signUpTitle: "Buat akun Anda",
    signUpDescription:
      "Mulai lacak lamaran, wawancara, dan pipeline pencarian kerja Anda.",
    noAccount: "Belum punya akun?",
    createOneFree: "Buat gratis",
    hasAccount: "Sudah punya akun?",
    signInLink: "Masuk",
    signInWithGoogle: "Masuk dengan Google",
    signUpWithGoogle: "Daftar dengan Google",
    signInWithGitHub: "Masuk dengan GitHub",
    signUpWithGitHub: "Daftar dengan GitHub",
    googleTermsPrefix: "Dengan melanjutkan, Anda menyetujui",
    termsOfService: "ketentuan layanan",
    and: "dan",
    privacyPolicy: "kebijakan privasi",
    errors: {
      googleSignInFailed:
        "Tidak dapat memulai masuk dengan Google. Silakan coba lagi.",
      githubSignInFailed:
        "Tidak dapat memulai masuk dengan GitHub. Silakan coba lagi.",
    },
  },
  landing: {
    meta: {
      title: "Jobmetry. Alat buat lamaran yang lebih produktif",
      description:
        "CV, lamaran, interview, sama reminder tercatat di satu tempat. Kamu fokus apply, tiap lamaran tetap jalan.",
    },
    hero: {
      title: "Alat buat lamaran yang lebih produktif",
      description:
        "CV, lamaran, interview, sama reminder tercatat di satu tempat. Kamu fokus apply, tiap lamaran tetap jalan.",
      getStarted: "Coba gratis",
      signIn: "Masuk",
    },
    showcases: {
      calendar: {
        title: "Interview? Follow up? Ga bakal kelewat",
      },
      analytics: {
        title: "Lihat mana yang beneran jalan",
      },
    },
    header: {
      signIn: "Masuk",
      getStarted: "Daftar",
      blog: "Blog",
      language: "Bahasa",
    },
    features: {
      title: "Yang kamu butuhin biar apply lebih kenceng",
      dashboard: {
        title: "Dashboard sekilas",
        description:
          "Login = langsung liat lamaran aktif, interview minggu ini, sama reminder yang telat.",
      },
      pipeline: {
        title: "Pipeline",
        description: "Wishlist sampai offer, board atau tabel, satu tampilan.",
      },
      cv: {
        title: "CV & tautan",
        description: "Tulis sekali, kirim satu link ke recruiter.",
      },
      calendar: {
        title: "Kalender",
        description: "Interview dan reminder di satu kalender.",
      },
      analytics: {
        title: "Analytics",
        description: "Response rate dan aktivitas, kebaca sekali lihat.",
      },
    },
    faq: {
      nav: "FAQ",
      title: "Pertanyaan sebelum kamu mulai lacak",
      what: {
        question: "Jobmetry nge-track apa aja?",
        answer:
          "Lamaran dari wishlist sampai offer, interview dan reminder follow-up di kalender, CV yang bisa kamu kirim sebagai tautan, plus response rate biar kelihatan channel mana yang beneran bales.",
      },
      free: {
        question: "Gratis?",
        answer:
          "Ya. Bikin akun, tambah lamaran pertama, pakai pipeline, CV, kalender, dan analytics tanpa bayar. Kalau suatu saat ada paket berbayar, harganya akan ditampilkan dulu sebelum ada tagihan.",
      },
      who: {
        question: "Ini buat recruiter?",
        answer:
          "Bukan. Jobmetry buat orang yang lagi apply. Bukan ATS buat tim hiring.",
      },
      cv: {
        question: "Bisa kirim CV lewat tautan, bukan PDF?",
        answer:
          "Bisa. Tulis CV di editor, nyalakan berbagi, kirim satu URL. PDF tetap bisa diekspor, dan tautan publik bisa dimatikan kapan saja.",
      },
      import: {
        question: "Lamaran yang sudah ada di spreadsheet bisa diimpor?",
        answer:
          "Bisa. Unduh template CSV, isi posisinya, lalu import. Kamu juga bisa nambah beberapa lamaran sekaligus dari layar bulk add.",
      },
      data: {
        question: "Kalau mau hapus datanya?",
        answer:
          "Catatan, lamaran, dan CV tetap di akunmu. Hapus akun dari Pengaturan → Akun, atau email support@jobmetry.com. Kami tidak menjual pencarian kerjamu ke perusahaan.",
      },
    },
    testimonials: {
      title: "Buat fase lamaran yang lagi berantakan",
      listLabel: "Ulasan dari orang yang pakai Jobmetry",
      ratingAria: "5 dari 5 bintang",
      review1: {
        topic: "Pipeline",
        quote:
          "paling kepake sih pipelinenya. wishlist sampe offer keliatan semua, langsung tau harus follow up yang mana.",
        name: "Andriansyah Ramadhan",
      },
      review2: {
        topic: "Kalender",
        quote:
          "kalender interview + reminder-nya yang ngebantu. jadwal masuk, notif muncul, jarang kelewat call.",
        name: "Alvin Reyvaldo",
      },
      review3: {
        topic: "Dasbor",
        quote:
          "dashboardnya simple: lamaran aktif, interview minggu ini, reminder yang telat. buka pagi, langsung tau harus ngapain.",
        name: "Jessa Ardhitya",
      },
      review4: {
        topic: "Tautan CV",
        quote:
          "link cv-nya underrated banget. recruiter minta resume, kirim satu url. ga perlu cari-cari pdf versi terbaru.",
        name: "Farhan Pratama",
      },
      review5: {
        topic: "Analitik",
        quote:
          "akhirnya keliatan lamaran mana yang beneran dapet balasan. response rate-nya ada, ga nebak-nebak lagi.",
        name: "Nadia Kusuma",
      },
      review6: {
        topic: "Follow-up",
        quote:
          "template follow-up ngebantu banget. dulu ngetik email 20 menit, sekarang tinggal edit dikit terus kirim.",
        name: "Dimas Wijaya",
      },
    },
    cta: {
      title: "Waktunya apply lebih produktif",
      createAccount: "Bikin akun gratis",
    },
    cvPage: {
      title: "Buat CV yang bisa dibagikan lewat tautan",
      previewShareUrl: "jobmetry.app/r/k8m2n4px",
      moments: {
        writeTitle: "Tulis",
        writeDescription:
          "Pilih bullet, lalu rapikan. Pengalaman, pendidikan, dan skill dalam satu dokumen.",
        shareTitle: "Bagikan",
        shareDescription:
          "Kirim tautan publik ke recruiter. Matikan kapan saja kamu mau.",
      },
    },
    pph21Page: {
      kicker: "PP 58/2023 · TER bulanan",
      title: "Kalkulator PPh 21",
      description:
        "Nominal di offer letter belum tentu yang masuk rekening. Isi gaji pokok, tunjangan, sama bonus. Slip-nya nampilin PPh 21 TER, BPJS, dan take-home pay.",
      incomeLegend: "Pendapatan bulan ini",
      baseSalary: "Gaji pokok",
      fixedAllowance: "Tunjangan tetap",
      fixedAllowanceHint:
        "Komponen bulanan seperti transport atau tunjangan jabatan. Masuk basis upah BPJS.",
      bonus: "Bonus / THR bulan ini",
      bonusHint:
        "Hanya yang dibayar bulan ini. Kena TER di bruto pajak, tidak ditambah ke upah BPJS.",
      statusLegend: "Pajak dan BPJS",
      ptkp: "Status PTKP",
      taxScheme: "Skema pajak",
      taxSchemeGross: "Gross — pajak dipotong dari karyawan",
      taxSchemeGrossHint:
        "Paling umum di offer letter. PPh 21 dipotong dari penghasilan tunai.",
      taxSchemeGrossUp: "Pajak ditanggung perusahaan (gross-up)",
      taxSchemeGrossUpHint:
        "Perusahaan menambah tunjangan pajak supaya PPh 21 tidak dipotong dari cash kamu.",
      hasNpwp: "Punya NPWP / NIK terdaftar",
      hasNpwpHint:
        "Tanpa NPWP, pemotongan 20% lebih tinggi dari jumlah TER.",
      bpjsEnrolled: "Terdaftar BPJS sebagai peserta PPU",
      bpjsEnrolledHint:
        "Porsi karyawan: JHT 2%, JP 1% (batas {jpCap}), Kesehatan 1% (batas {kesehatanCap}).",
      jkkLevel: "Tingkat risiko JKK (perusahaan)",
      jkk: {
        very_low: "Sangat rendah (0,24%) — kerja kantor",
        low: "Rendah (0,54%)",
        medium: "Sedang (0,89%)",
        high: "Tinggi (1,27%)",
        very_high: "Sangat tinggi (1,74%)",
      },
      ptkpStatus: {
        "TK/0": "Tidak kawin, tanpa tanggungan",
        "TK/1": "Tidak kawin, 1 tanggungan",
        "TK/2": "Tidak kawin, 2 tanggungan",
        "TK/3": "Tidak kawin, 3 tanggungan",
        "K/0": "Kawin, tanpa tanggungan",
        "K/1": "Kawin, 1 tanggungan",
        "K/2": "Kawin, 2 tanggungan",
        "K/3": "Kawin, 3 tanggungan",
      },
      slipLabel: "Slip gaji simulasi",
      takeHomePay: "Take-home pay",
      companyCost: "Biaya perusahaan {amount}",
      incomeSection: "Pendapatan",
      cashIncome: "Total pendapatan tunai",
      deductionSection: "Potongan karyawan",
      slipJht: "BPJS JHT 2%",
      slipJp: "BPJS JP 1%",
      slipKesehatan: "BPJS Kesehatan 1%",
      slipPph: "PPh 21 — TER {category} ({rate})",
      totalDeductions: "Total potongan",
      taxSection: "Basis pajak",
      taxableCash: "Penghasilan tunai kena pajak",
      taxableAdditions: "JKK, JKM, Kesehatan perusahaan",
      taxAllowance: "Tunjangan pajak",
      taxableBruto: "Bruto basis pajak",
      disclaimer:
        "Estimasi untuk pegawai tetap di masa reguler (Januari–November) dengan TER PP 58/2023. Desember memakai hitungan tahunan Pasal 17. Slip perusahaan bisa beda karena UMP, lembur, atau kebijakan payroll.",
      guideTitle: "Dari mana angka take-home itu disusun",
      guideIntro:
        "Tabel TER-nya sama dengan slip di atas. Bulan biasa, NPWP, BPJS sebagai peserta PPU, JKK kantor 0,24%, pajak dipotong dari karyawan.",
      examplesTitle: "Kalau offer letter-nya segini",
      examplesCaption: "Gaji pokok saja. Tanpa tunjangan, tanpa bonus.",
      examplesTakeHome: "Take-home",
      examplesTer: "TER {category} {rate}",
      thrTitle: "THR di bulan yang sama bisa pindah lapisan",
      thrDescription:
        "Pada {base} (TK/0), TER {regularRate} dan take-home {regularTakeHome}. Tambah THR sebesar {base}, TER jadi {thrRate}, take-home {thrTakeHome}. Tarifnya pakai bruto bulan itu. Desember baru menyesuaikan setahun dengan Pasal 17.",
      ptkpTitle: "Status PTKP dan kategori TER",
      ptkpDescription:
        "PP 58/2023 mengelompokkan status PTKP ke tiga tabel bulanan. Pilih status yang akan kamu laporkan ke payroll. Kategorinya mengikuti status itu.",
      ptkpColumnStatus: "Status",
      ptkpColumnAnnual: "PTKP / tahun",
      ptkpColumnTer: "TER",
      brutoTitle: "Bruto pajak lebih besar dari cash",
      brutoCash:
        "Pendapatan tunai adalah gaji pokok, tunjangan tetap, plus bonus atau THR bulan ini.",
      brutoAdded:
        "Ditambah ke basis TER (PMK 168/2023): JKK perusahaan, JKM 0,3%, dan Kesehatan 4%.",
      brutoNotAdded: "Tidak ditambah: JHT perusahaan 3,7% dan JP 2%.",
      brutoEmployee:
        "Kesehatan 1% milikmu keluar dari rekening, tapi tidak mengurangi basis TER. JHT 2% dan JP 1% memotong take-home sekarang, dan baru jadi pengurang di perhitungan Pasal 17 bulan Desember.",
      decemberNote:
        "Kalkulator ini untuk Januari–November. Di Desember, atau di bulan terakhir kerja, payroll menghitung ulang setahun: bruto tahunan dikurangi biaya jabatan (5%, maksimal Rp 6.000.000), JHT dan JP karyawan yang boleh dikurangkan, dan PTKP, lalu Pasal 17. Selisihnya dengan TER Januari–November diselesaikan di slip itu.",
      sourcesLabel: "Sumber",
      source: {
        djp: "Penjelasan DJP soal TER",
        pp: "PP 58/2023",
        pmk: "PMK 168/2023",
      },
      faqTitle: "Pertanyaan seputar PPh 21 dan gaji bersih",
      faq: {
        bruteVsTakeHome: {
          question: "Apa bedanya gaji bruto dan take-home pay?",
          answer:
            "Bruto adalah penghasilan sebelum potongan: gaji pokok, tunjangan, lembur, bonus, THR. Take-home pay adalah sisa setelah PPh 21, porsi BPJS karyawan, dan potongan lain sesuai kebijakan perusahaan.",
        },
        allowanceTaxed: {
          question: "Apakah tunjangan dan bonus kena PPh 21?",
          answer:
            "Umumnya iya. TER dipakai ke bruto kena pajak bulan itu, yang bisa termasuk tunjangan, bonus, komisi, dan THR. Tunjangan tetap biasanya juga masuk upah BPJS; bonus/THR tidak teratur biasanya tidak.",
        },
        thrMonth: {
          question: "Kenapa potongan pajak di bulan THR lebih besar?",
          answer:
            "TER memakai bruto bulan berjalan. THR nambah bruto itu, jadi kamu bisa naik ke lapisan TER yang lebih tinggi di bulan tersebut. Desember baru merapikan hitungan setahun pakai Pasal 17.",
        },
        bpjsSplit: {
          question: "Apakah seluruh iuran BPJS dipotong dari gaji karyawan?",
          answer:
            "Tidak. Karyawan biasanya bayar JHT 2%, JP 1%, dan Kesehatan 1%. Perusahaan bayar JHT 3,7%, JP 2%, Kesehatan 4%, plus JKK dan JKM. JKK, JKM, dan porsi Kesehatan perusahaan ditambahkan ke bruto PPh 21.",
        },
        terVsDecember: {
          question: "Kalkulator ini menghitung Desember juga?",
          answer:
            "Tidak. Ini TER bulanan untuk Januari–November. Di Desember, atau saat kamu resign, payroll menghitung ulang penghasilan setahun dikurangi biaya jabatan, iuran pensiun, dan PTKP, lalu memakai Pasal 17 dan mengkredit pajak yang sudah dipotong.",
        },
        npwp: {
          question: "Kalau belum punya NPWP?",
          answer:
            "Pemotongan 20% lebih tinggi dari jumlah TER. Setelah NPWP atau NIK pajak terdaftar, surcharge itu hilang di slip berikutnya.",
        },
        matchesSlip: {
          question: "Hasilnya sama persis dengan slip gaji perusahaan?",
          answer:
            "Anggap ini estimasi. Perusahaan beda-beda soal basis upah BPJS, lantai UMP, lembur, kasbon, dan apakah pajak gross atau ditanggung kantor. Pakai buat baca offer, lalu cocokkan dengan slip aslinya.",
        },
        trackOffer: {
          question: "Habis tahu take-home, lanjut ngapain?",
          answer:
            "Kalau lagi banding offer, simpan tiap peran di Jobmetry beserta rentang gaji dan tahap interview berikutnya. Kalkulator kasih angkanya. Pipeline kasih tau percakapan mana yang masih hidup.",
        },
      },
      ctaTitle: "Offer itu angka. Lacak sisa pencariannya",
      meta: {
        title: "Kalkulator PPh 21 & gaji bersih",
        description:
          "Hitung take-home pay dari gaji pokok, tunjangan, BPJS, dan PPh 21 TER (PP 58/2023). Gratis, tanpa daftar.",
      },
    },
    previews: {
      table: {
        next: {
          panelInterview: "Interview panel · Kam",
          recruiterCall: "Call recruiter · Rab",
          respondByFri: "Balas sebelum Jum",
          followUpMon: "Follow up · Sen",
        },
      },
      calendar: {
        phoneScreenAccenture: "Phone screen · Accenture",
        panelSiloam: "Interview panel · Siloam",
        prepIkea: "Catatan prep: IKEA",
        hiringRuangguru: "Hiring manager · Ruangguru",
        offerSiloam: "Balas offer · Siloam",
        cultureMandiri: "Culture fit · Bank Mandiri",
      },
      analytics: {
        ofApplications: "{numerator} dari {denominator} lamaran",
        ofResponses: "{numerator} dari {denominator} respons",
        ofInterviews: "{numerator} dari {denominator} wawancara",
      },
    },
    footer: {
      tagline: "Alat buat lamaran yang lebih produktif.",
      copyright: "© {yearRange} Jobmetry. Hak cipta dilindungi.",
      madeWith: "Made with love by",
      terms: "Ketentuan Layanan",
      privacy: "Kebijakan Privasi",
      signIn: "Masuk",
      createAccount: "Bikin akun",
      buatCv: "CV",
      pph21: "PPh 21",
      product: "Produk",
      account: "Akun",
      legal: "Kebijakan",
    },
  },
  dashboard: {
    statusDescription: "Status: {status}",
    noUpdates: "Tidak ada pembaruan dalam {days} hari ({status}).",
    summary: {
      withAttention:
        "{interviews} wawancara mendatang · {attention} item perlu perhatian",
      withInterviews: "{count} wawancara mendatang",
    },
    insights: {
      noResponse: "Belum ada respons",
      needsFollowup: "Follow up",
      interviewPrep: "Persiapan wawancara",
      stale: "Tidak aktif",
    },
    panels: {
      nextInterview: "Wawancara berikutnya",
      nextInterviewEmptyDescription:
        "Tambahkan tahap di sebuah lamaran. Yang terdekat akan muncul di sini.",
      needsAttention: "Perlu perhatian",
      allClear: "Tidak ada pengingat atau follow-up yang tertunda.",
      upcomingInterviews: "Selanjutnya",
      recentActivity: "Aktivitas terbaru",
      stageBreakdown: "Pipeline",
      stageBreakdownEmpty: "Tambahkan lamaran untuk melihat distribusi tahap.",
      weeklyActivity: "Minggu ini",
      weeklyActivityEmpty: "Belum ada pengajuan minggu ini.",
      noInterviews: "Belum ada wawancara terjadwal.",
      noMoreInterviews: "Tidak ada wawancara lain yang terjadwal.",
      noActivity: "Aktivitas akan muncul saat Anda melacak lamaran.",
      unscheduled: "Belum dijadwalkan",
      prepare: "Persiapkan",
      viewApplication: "Lihat lamaran",
      viewCalendar: "Lihat kalender",
      allApplications: "Semua lamaran",
      followUpFor: "Follow up {position}",
      totalApplications: "{count} total lamaran",
      weeklySubmissions: "{count} pengajuan dalam 7 hari terakhir",
      addFirstApplication: "Tambah lamaran pertama",
      addFirstApplicationAria: "Tambah lamaran pertama Anda",
    },
    stats: {
      activeApplications: {
        label: "Lamaran aktif",
        hint: "Di pipeline Anda saat ini",
      },
      submittedThisWeek: {
        label: "Minggu ini",
        hint: "Sejak Senin",
      },
      activeInterviews: {
        label: "Wawancara",
        hint: "Terjadwal atau berlangsung",
      },
      offers: {
        label: "Offer",
        hint: "Menunggu atau diterima",
      },
      rejections: {
        label: "Penolakan",
        hint: "Termasuk peran yang menghilang",
      },
      overdueFollowUps: {
        label: "Terlambat",
        hint: "Pengingat sudah lewat",
      },
    },
    overview: {
      viewApplications: "Lihat lamaran",
      viewCalendar: "Lihat kalender",
      statAria: "{label}: {value}. {hint}",
    },
  },
  admin: {
    errors: {
      loadFailed: "Metrik admin gagal dimuat",
      loadFailedDescription:
        "Terjadi kesalahan saat memuat penggunaan produk.",
      forbidden: "Anda tidak punya akses ke admin.",
    },
    summary: "{users} akun di Jobmetry",
    stats: {
      weeklyActiveUsers: {
        label: "Pengguna aktif mingguan",
        hint: "Masuk dalam 7 hari terakhir",
      },
      monthlyActiveUsers: {
        label: "Pengguna aktif bulanan",
        hint: "Masuk dalam 30 hari terakhir",
      },
      monthlyApplications: {
        label: "Lamaran bulanan",
        hint: "Dibuat di bulan kalender ini",
      },
      usersWithApplications: {
        label: "Pengguna dengan lamaran",
        hint: "{count} dari {users} akun sudah mencatat setidaknya satu lamaran",
      },
      totalApplications: {
        label: "Lamaran tercatat",
        hint: "Dari semua akun",
      },
    },
    statAria: "{label}: {value}. {hint}",
    recentActivity: {
      title: "Aktivitas terbaru",
      empty: "Belum ada masuk atau lamaran.",
      account: "Akun",
      applications: "Lamaran",
      lastSignedIn: "Terakhir masuk",
      lastApplication: "Lamaran terakhir",
      neverSignedIn: "Belum pernah masuk",
      noApplications: "Tidak ada",
      noEmail: "Tanpa email",
      footer: "Masuk atau lamaran paling baru, hingga 20 akun.",
    },
    applicationsByMonth: {
      title: "Lamaran per bulan",
      empty: "Belum ada lamaran yang dicatat.",
      footer: "{count} lamaran dalam 8 bulan terakhir",
    },
  },
  prep: {
    english: "Bahasa Inggris",
    bahasa: "Bahasa Indonesia",
    languageTabs: "Bahasa",
    addQuestion: "Tambah pertanyaan",
    addFromTemplate: "Tambah dari template",
    useTemplate: "Gunakan template jawaban",
    useTemplateConfirmTitle: "Ganti jawaban Anda?",
    useTemplateConfirmDescription:
      "Ini akan menimpa jawaban Bahasa Inggris dan Indonesia saat ini dengan kerangka template.",
    questionLabel: "Pertanyaan",
    answerLabel: "Jawaban Anda",
    questionPlaceholder: "mis. Ceritakan tentang diri Anda",
    answerPlaceholder: "Tulis jawaban yang bisa dipakai ulang di sini…",
    untitledQuestion: "Pertanyaan tanpa judul",
    save: "Simpan",
    saving: "Menyimpan…",
    saved: "Tersimpan",
    unsaved: "Belum disimpan",
    discard: "Buang",
    delete: "Hapus",
    deleteConfirmTitle: "Hapus pertanyaan ini?",
    deleteConfirmDescription:
      "Pertanyaan dan jawaban ini akan dihapus dari bank Anda.",
    toast: {
      created: "Pertanyaan ditambahkan",
      createdDescription: "Mulai menulis jawaban dalam Bahasa Inggris atau Indonesia.",
      updated: "Jawaban disimpan",
      updatedDescription: "Perubahan Anda telah disimpan.",
      deleted: "Pertanyaan dihapus",
      genericError: "Terjadi kesalahan. Silakan coba lagi.",
    },
    empty: "Kosong",
    hasAnswer: "Siap",
    progressSummary: "{ready} dari {total} siap",
    filterLabel: "Filter berdasarkan status",
    filterAll: "Semua",
    filterReady: "Siap",
    filterEmpty: "Kosong",
    searchPlaceholder: "Cari pertanyaan atau jawaban…",
    searchAria: "Cari answer bank",
    noMatchesTitle: "Tidak ada pertanyaan yang cocok",
    noMatchesDescription: "Coba kata kunci lain atau hapus filter Anda.",
    clearFilters: "Hapus filter",
    loadErrorTitle: "Tidak dapat memuat answer bank",
    loadErrorDescription:
      "Terjadi kesalahan saat memuat jawaban Anda.",
    templatePickerTitle: "Pilih template",
    templatePickerDescription:
      "Pertanyaan wawancara umum dengan kerangka jawaban dalam Bahasa Inggris dan Indonesia.",
    categories: {
      introduction: "Perkenalan",
      motivation: "Motivasi",
      behavioral: "Perilaku",
      compensation: "Kompensasi",
    },
    questions: {
      tell_me_about_yourself: {
        title: "Ceritakan tentang diri Anda",
        hint: "Pitch 2–3 menit: peran saat ini → sorotan relevan → mengapa peluang ini",
        templateEn:
          "I'm currently a [role] at [company], where I [key responsibility].\n\nPreviously, I [relevant experience or achievement with a metric].\n\nI'm excited about this role because [connection to the team, product, or mission].",
        templateId:
          "Saat ini saya bekerja sebagai [peran] di [perusahaan], di mana saya [tanggung jawab utama].\n\nSebelumnya, saya [pengalaman atau pencapaian relevan dengan angka].\n\nSaya tertarik dengan peran ini karena [koneksi ke tim, produk, atau misi].",
      },
      why_leaving: {
        title: "Mengapa Anda meninggalkan pekerjaan saat ini?",
        hint: "Tetap positif — fokus pada pertumbuhan, bukan keluhan",
        templateEn:
          "I've learned a lot in my current role, especially around [skill or domain].\n\nI'm now looking for [specific growth area] that aligns better with where I want to take my career.\n\nThis move is about [forward-looking reason], not dissatisfaction with my current team.",
        templateId:
          "Saya banyak belajar di peran saat ini, terutama di bidang [keahlian atau domain].\n\nSekarang saya mencari [area pertumbuhan spesifik] yang lebih selaras dengan arah karier saya.\n\nKeputusan ini tentang [alasan ke depan], bukan ketidakpuasan terhadap tim saya saat ini.",
      },
      why_this_company: {
        title: "Mengapa perusahaan ini?",
        hint: "Tunjukkan riset Anda — misi, produk, budaya, atau tim",
        templateEn:
          "What stood out to me about [company] is [specific product, mission, or market position].\n\nThe [team / role / problem space] matches my background in [relevant experience].\n\nI'm especially drawn to [values, culture, or recent news] and how I could contribute to [concrete impact].",
        templateId:
          "Yang menonjol bagi saya tentang [perusahaan] adalah [produk, misi, atau posisi pasar spesifik].\n\n[Tim / peran / ruang masalah] ini cocok dengan latar belakang saya di [pengalaman relevan].\n\nSaya tertarik pada [nilai, budaya, atau berita terbaru] dan bagaimana saya bisa berkontribusi pada [dampak konkret].",
      },
      greatest_achievement: {
        title: "Pencapaian terbesar",
        hint: "Gunakan STAR: Situation, Task, Action, Result — sertakan angka jika memungkinkan",
        templateEn:
          "Situation: [context and stakes]\nTask: [your responsibility]\nAction: [what you did specifically]\nResult: [outcome with metric, e.g. reduced time by 30%, grew revenue by $X]",
        templateId:
          "Situation: [konteks dan taruhannya]\nTask: [tanggung jawab Anda]\nAction: [apa yang Anda lakukan secara spesifik]\nResult: [hasil dengan metrik, mis. mengurangi waktu 30%, meningkatkan pendapatan $X]",
      },
      conflict_at_work: {
        title: "Konflik di tempat kerja",
        hint: "Tunjukkan profesionalisme — tidak setuju, dengarkan, selesaikan, belajar",
        templateEn:
          "Situation: [disagreement with colleague or stakeholder on approach]\nTask: [need to deliver despite different views]\nAction: [how you listened, found common ground, and proposed a path forward]\nResult: [resolution and what you learned about collaboration]",
        templateId:
          "Situation: [perbedaan pendapat dengan rekan atau pemangku kepentingan]\nTask: [perlu menyelesaikan meski pandangan berbeda]\nAction: [cara Anda mendengarkan, mencari titik temu, dan mengusulkan jalan keluar]\nResult: [resolusi dan pelajaran tentang kolaborasi]",
      },
      leadership_story: {
        title: "Cerita kepemimpinan",
        hint: "Kepemimpinan tanpa jabatan tetap dihitung — pengaruh, inisiatif, mentoring",
        templateEn:
          "Situation: [team challenge or gap in ownership]\nTask: [what needed to happen and why you stepped up]\nAction: [how you aligned people, set direction, or unblocked the team]\nResult: [team or project outcome, and how others benefited]",
        templateId:
          "Situation: [tantangan tim atau kekosongan kepemilikan]\nTask: [apa yang perlu terjadi dan mengapa Anda maju]\nAction: [cara Anda menyelaraskan orang, menetapkan arah, atau membuka jalan tim]\nResult: [hasil tim atau proyek, dan manfaat bagi orang lain]",
      },
      failure_story: {
        title: "Cerita kegagalan",
        hint: "Akui dengan jujur — apa yang terjadi, apa yang dipelajari, apa yang berubah",
        templateEn:
          "Situation: [project or decision that didn't go as planned]\nWhat went wrong: [your part in it — no blaming others]\nWhat I learned: [specific lesson]\nWhat I do differently now: [concrete behavior change]",
        templateId:
          "Situation: [proyek atau keputusan yang tidak berjalan sesuai rencana]\nYang salah: [bagian Anda — tanpa menyalahkan orang lain]\nYang saya pelajari: [pelajaran spesifik]\nYang saya lakukan berbeda sekarang: [perubahan perilaku konkret]",
      },
      salary_expectation: {
        title: "Ekspektasi gaji",
        hint: "Berikan rentang yang sudah diteliti; sebutkan fleksibilitas pada total kompensasi",
        templateEn:
          "Based on my research for this role, level, and location, I'm targeting a base salary in the range of [X–Y] [currency].\n\nI'm open to discussing the full package — equity, bonus, benefits — depending on the overall offer.\n\nI'm most focused on finding the right fit, and I'm confident we can align on fair compensation.",
        templateId:
          "Berdasarkan riset saya untuk peran, level, dan lokasi ini, saya menargetkan gaji pokok dalam rentang [X–Y] [mata uang].\n\nSaya terbuka membahas paket lengkap — ekuitas, bonus, tunjangan — tergantung penawaran keseluruhan.\n\nFokus utama saya menemukan kecocokan yang tepat, dan saya yakin kita bisa menyepakati kompensasi yang adil.",
      },
    },
  },
  interviewPrep: {
    title: "Persiapan wawancara",
    backToApplication: "Kembali ke lamaran",
    openAnswerBank: "Buka bank jawaban",
    editInAnswerBank: "Edit di bank jawaban",
    addFromTemplate: "Tambah dari template",
    noAnswerYet: "Belum ada jawaban tersimpan.",
    progress: "{done} dari {total} selesai",
    notScheduled: "Belum dijadwalkan",
    startingNow: "Dimulai sekarang",
    startingSoon: "Segera dimulai",
    past: "Wawancara sudah lewat",
    joinMeeting: "Gabung rapat",
    viewJobPosting: "Lihat lowongan",
    countdownLabel: "Waktu menuju wawancara",
    jobRequirementsEmptyTitle: "Belum ada deskripsi pekerjaan",
    jobRequirementsEmptyDescription:
      "Tambahkan persyaratan utama dari lowongan agar persiapan Anda lebih terarah.",
    addJobDescription: "Tambah deskripsi pekerjaan",
    addItem: "Tambah item",
    removeItem: "Hapus",
    itemPlaceholder: "Tambah item baru…",
    companyResearchPlaceholder:
      "Apa yang dilakukan perusahaan? Berita terbaru, budaya, produk, alasan Anda tertarik…",
    stageIntroPlaceholder:
      "Opsional: catatan singkat khusus untuk peran dan perusahaan ini…",
    sections: {
      companySummary: "Ringkasan perusahaan",
      jobRequirements: "Persyaratan pekerjaan",
      personalIntro: "Perkenalan diri",
      starStories: "Cerita STAR",
      possibleQuestions: "Kemungkinan pertanyaan",
      questionsToAsk: "Pertanyaan untuk pewawancara",
      technicalTopics: "Persiapan khusus peran",
      checklist: "Checklist",
    },
    practiced: "Sudah dipraktikkan",
    markPracticed: "Tandai sudah dipraktikkan",
    defaultChecklist: {
      review_job_description: "Tinjau deskripsi pekerjaan",
      research_company: "Riset perusahaan",
      prepare_questions: "Siapkan pertanyaan untuk pewawancara",
      review_star_stories: "Tinjau cerita STAR",
      test_meeting_link: "Uji tautan rapat dan perangkat",
      review_intro: "Latih perkenalan diri",
    },
    defaultQuestionsToAsk: {
      role_day_to_day: "Seperti apa hari biasa di peran ini?",
      team_structure: "Bagaimana struktur timnya?",
      hiring_timeline: "Apa langkah dan timeline selanjutnya?",
      team_success: "Bagaimana Anda mengukur kesuksesan tim ini?",
      role_challenges: "Apa tantangan terbesar di peran ini?",
      management_style: "Bagaimana gaya manajemen Anda?",
      tech_stack: "Alat dan sistem apa yang digunakan tim?",
      team_practices: "Bagaimana tim berkolaborasi dan bekerja sehari-hari?",
      onboarding: "Seperti apa proses onboarding-nya?",
      interview_format: "Apa yang harus saya harapkan dari format wawancara ini?",
      evaluation_criteria: "Bagaimana kandidat dinilai di babak ini?",
      architecture: "Bagaimana tim atau departemen ini diorganisir?",
      scale_challenges: "Apa tantangan utama yang dihadapi tim?",
      team_culture: "Bagaimana Anda menggambarkan budaya tim?",
      collaboration: "Bagaimana tim berkolaborasi lintas fungsi?",
      growth_opportunities: "Peluang pertumbuhan apa yang ada di tim ini?",
      decision_timeline: "Kapan keputusan diharapkan diambil?",
      team_priorities: "Apa prioritas utama tim kuartal ini?",
      compensation_structure: "Bagaimana struktur kompensasinya?",
      benefits: "Bisakah Anda jelaskan benefit dan fasilitasnya?",
      start_date: "Kapan tanggal mulai yang diharapkan?",
    },
    defaultTechnicalTopics: {
      review_fundamentals: "Tinjau fundamental inti untuk peran ini",
      practice_coding: "Latih latihan atau skenario khusus peran",
      system_design: "Siapkan studi kasus atau contoh pekerjaan",
    },
    toast: {
      genericError: "Terjadi kesalahan. Silakan coba lagi.",
    },
  },
  cv: {
    create: "CV baru",
    untitled: "CV tanpa judul",
    backToList: "Kembali ke daftar CV",
    delete: "Hapus",
    deleteConfirmTitle: "Hapus CV ini?",
    deleteConfirmDescription:
      "CV ini akan dihapus permanen. Tindakan ini tidak dapat dibatalkan.",
    emptyPreview: "Dokumen kosong",
    pageLabel: "Halaman {page} dari {total}",
    pageCount: "{count} halaman",
    updatedAt: "Diperbarui {date}",
    addExperience: "Tambah pengalaman",
    addEducation: "Tambah pendidikan",
    removeExperience: "Hapus pengalaman",
    removeEducation: "Hapus pendidikan",
    loadErrorTitle: "Gagal memuat CV",
    loadErrorDescription: "Terjadi kesalahan saat memuat dokumen Anda.",
    notFoundTitle: "CV tidak ditemukan",
    notFoundDescription: "Dokumen ini mungkin sudah dihapus.",
    templatePickerTitle: "Pilih template",
    templatePickerDescription: "Pilih format untuk mulai. Semua bisa diedit.",
    templateCategories: {
      classic: "Klasik",
      ats: "Ramah ATS",
      flexible: "Fleksibel",
      simple: "Sederhana",
    },
    templates: {
      harvard: {
        title: "Harvard",
        description:
          "Urutan pendidikan dulu dengan bullet ber-action verb. Gaya serif bersih untuk consulting dan finance.",
        bestFor: "Mahasiswa, early career, consulting, finance",
      },
      chronological: {
        title: "Kronologis",
        description:
          "Pengalaman dulu (terbaru di atas) plus ringkasan singkat. Format yang paling sering diharapkan recruiter dan ATS.",
        bestFor: "Riwayat karier stabil, peran korporat",
      },
      hybrid: {
        title: "Hybrid",
        description:
          "Skills/kompetensi di depan, lalu pengalaman ber-tanggal. Menonjolkan kekuatan transferable dengan timeline jelas.",
        bestFor: "Career switcher, tech, latar belakang campuran",
      },
      minimal: {
        title: "Minimal",
        description:
          "Struktur satu halaman ringkas dengan section penting dan prompt singkat.",
        bestFor: "Mulai bersih dengan sedikit panduan",
      },
      blank: {
        title: "Kosong",
        description:
          "Hanya nama dan kontak. Bangun section sendiri dari awal.",
        bestFor: "Bangun struktur sendiri",
      },
    },
    editor: {
      placeholder: "Mulai mengetik…",
    },
    toolbar: {
      undo: "Undo",
      redo: "Redo",
      style: "Gaya teks",
      normalText: "Teks normal",
      title: "Judul",
      heading: "Heading",
      subheading: "Subheading",
      font: "Font",
      fontSize: "Ukuran font",
      bold: "Bold",
      italic: "Italic",
      underline: "Underline",
      strikethrough: "Strikethrough",
      textColor: "Warna teks",
      highlight: "Highlight",
      link: "Sisipkan tautan",
      linkPrompt: "Masukkan URL tautan",
      alignLeft: "Rata kiri",
      alignCenter: "Rata tengah",
      alignRight: "Rata kanan",
      bulletList: "Daftar berpoin",
      numberedList: "Daftar bernomor",
    },
    saveStatus: {
      saving: "Menyimpan…",
      saved: "Tersimpan",
      unsaved: "Mengedit…",
      error: "Gagal menyimpan",
    },
    exportPdf: "Ekspor PDF",
    share: {
      button: "Bagikan",
      title: "Bagikan CV",
      description:
        "Buat tautan publik agar recruiter bisa melihat CV ini tanpa masuk akun.",
      descriptionActive:
        "Siapa pun yang punya tautan ini bisa melihat salinan CV Anda (hanya baca).",
      enable: "Buat tautan berbagi",
      disable: "Matikan berbagi",
      copy: "Salin",
      copied: "Disalin",
      poweredBy: "Dibagikan lewat {name}",
      ctaTitle: "Buat CV kamu di {name}",
      ctaDescription:
        "Tulis sekali, bagikan tautan ke recruiter, dan lacak semua lamaran di satu tempat.",
      ctaLabel: "Buat akun gratis",
      notFoundTitle: "CV tidak ditemukan",
      notFoundDescription:
        "Tautan ini mungkin sudah dimatikan atau tidak pernah ada.",
      goHome: "Ke beranda",
    },
    sections: {
      summary: "Ringkasan",
      education: "Pendidikan",
      experience: "Pengalaman",
      leadership: "Kepemimpinan & Aktivitas",
      skills: "Keahlian",
    },
    fields: {
      title: "Judul dokumen",
      fullName: "Nama lengkap",
      headline: "Headline",
      email: "Email",
      phone: "Telepon",
      location: "Lokasi",
      website: "Website",
      summary: "Ringkasan profesional",
      jobTitle: "Jabatan",
      company: "Perusahaan",
      jobLocation: "Lokasi kerja",
      startDate: "Tanggal mulai",
      endDate: "Tanggal selesai",
      jobDescription: "Deskripsi peran",
      school: "Sekolah",
      degree: "Gelar",
      eduLocation: "Lokasi sekolah",
      eduDescription: "Detail pendidikan",
      skills: "Keahlian",
    },
    placeholders: {
      fullName: "Nama Anda",
      headline: "Product designer · Frontend engineer",
      email: "anda@email.com",
      phone: "+62 812 0000 0000",
      location: "Jakarta, Indonesia",
      website: "portfolio.com",
      summary:
        "Tulis ringkasan singkat pengalaman, kekuatan, dan arah yang Anda cari.",
      jobTitle: "Judul peran",
      company: "Nama perusahaan",
      jobLocation: "Kota / Remote",
      startDate: "Jan 2022",
      endDate: "Sekarang",
      jobDescription:
        "Jelaskan tanggung jawab, dampak, dan tools yang Anda gunakan.",
      school: "Universitas atau sekolah",
      degree: "Gelar · Jurusan",
      eduLocation: "Kota",
      eduDescription: "Mata kuliah, prestasi, atau aktivitas penting.",
      skills: "TypeScript, React, Product design, SQL…",
    },
    toast: {
      created: "CV dibuat",
      createdDescription:
        "Gunakan toolbar untuk memformat teks — perubahan tersimpan otomatis.",
      deleted: "CV dihapus",
      genericError: "Terjadi kesalahan. Silakan coba lagi.",
      exportFailed: "Gagal mengekspor PDF",
      exportFailedDescription: "Coba lagi sebentar.",
      exportPopupBlocked:
        "Izinkan pop-up untuk situs ini, lalu coba Ekspor PDF lagi.",
      shareEnabled: "Tautan berbagi siap",
      shareEnabledDescription: "Salin tautan dan kirim ke recruiter.",
      shareDisabled: "Berbagi dimatikan",
    },
  },
  publicProfile: {
    poweredBy: "Dibagikan lewat {name}",
    experience: "Pengalaman",
    education: "Pendidikan",
    skills: "Keahlian",
    viewCv: "Lihat CV",
    ctaTitle: "Lacak pencarian kerja dengan {name}",
    ctaDescription:
      "Buat profil publik, bagikan CV, dan kelola setiap lamaran di satu tempat.",
    ctaLabel: "Buat akun gratis",
    notFoundTitle: "Profil tidak ditemukan",
    notFoundDescription:
      "Profil ini mungkin privat, belum dipublikasikan, atau tidak pernah ada.",
    goHome: "Ke beranda",
  },
};
