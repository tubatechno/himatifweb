<script setup lang="ts">
import { EVENT_DATA } from '~/data/event'

const activeKategoriTab = useActiveKategoriTab()

const isAkademik = computed(() => activeKategoriTab.value === 'Akademik')
const activeFormUrl = computed(() =>
  isAkademik.value ? EVENT_DATA.linkPendaftaranAkademik : EVENT_DATA.linkPendaftaranNonAkademik
)
</script>

<template>
  <section id="daftar" class="scroll-mt-20 border-b-2 border-ink bg-mist px-6 py-16 md:py-24">
    <div class="mx-auto max-w-5xl">
      <div class="max-w-2xl">
        <div class="flex flex-wrap items-center gap-2">
          <span class="rounded-sm bg-signal px-3 py-1 font-sans text-xs font-bold uppercase tracking-wider text-ink">
            Registrasi Tim
          </span>
          <span
            :class="[
              'rounded-sm px-3 py-1 font-sans text-xs font-bold uppercase tracking-wider',
              isAkademik ? 'bg-azure text-white' : 'bg-coral text-ink'
            ]"
          >
            {{ isAkademik ? 'Khusus Lomba Akademik' : 'Khusus Lomba Non-Akademik' }}
          </span>
        </div>

        <h2 class="mt-4 font-display text-4xl font-extrabold text-ink md:text-5xl">
          {{ isAkademik ? 'Formulir Pendaftaran Lomba Akademik' : 'Formulir Pendaftaran Lomba Non-Akademik' }}
        </h2>

        <p class="mt-4 font-sans text-base leading-relaxed text-ink-600">
          <template v-if="isAkademik">
            Formulir pendaftaran di bawah ini <strong>khusus untuk cabang lomba Akademik (Web Development &amp; Game Development)</strong>. Pastikan semua data yang dimasukkan benar dan lengkap — panitia akan menghubungi ketua tim melalui WhatsApp setelah verifikasi.
          </template>
          <template v-else>
            Formulir pendaftaran di bawah ini <strong>khusus untuk cabang lomba Non-Akademik (Futsal, Voli Putri, Badminton, &amp; MLBB)</strong>. Pastikan seluruh data tim diisi dengan benar sesuai ketentuan cabang lomba yang diikuti.
          </template>
        </p>

        <div class="mt-6 inline-flex rounded-sm border-2 border-ink" role="group" aria-label="Pilih Formulir Kategori">
          <button
            type="button"
            :class="[
              'px-4 py-2 font-sans text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-azure',
              isAkademik ? 'bg-azure text-white' : 'bg-white text-ink hover:bg-ink/5'
            ]"
            @click="activeKategoriTab = 'Akademik'"
          >
            🎓 Form Akademik
          </button>
          <button
            type="button"
            :class="[
              'border-l-2 border-ink px-4 py-2 font-sans text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-azure',
              !isAkademik ? 'bg-coral text-ink' : 'bg-white text-ink hover:bg-ink/5'
            ]"
            @click="activeKategoriTab = 'Non-Akademik'"
          >
            🏆 Form Non-Akademik
          </button>
        </div>

        <div class="mt-6 space-y-3 rounded-sm border-2 border-ink bg-white p-5">
          <div class="flex items-center justify-between gap-4">
            <span class="font-sans text-xs font-bold uppercase text-ink-600">Berlaku Untuk:</span>
            <span class="text-right font-sans text-sm font-bold text-ink">
              {{ isAkademik ? 'Web Development & Game Development' : 'Futsal, Voli Putri, Badminton, & MLBB' }}
            </span>
          </div>
          <div class="flex items-center justify-between border-t border-ink/20 pt-2">
            <span class="font-sans text-xs font-bold uppercase text-ink-600">Status Pendaftaran:</span>
            <span
              :class="[
                'rounded-sm px-2.5 py-0.5 font-sans text-xs font-bold text-white',
                EVENT_DATA.statusPendaftaranBuka ? 'bg-ok' : 'bg-danger'
              ]"
            >
              {{ EVENT_DATA.statusPendaftaranBuka ? 'Dibuka' : 'Ditutup' }}
            </span>
          </div>
          <div class="flex items-center justify-between border-t border-ink/20 pt-2">
            <span class="font-sans text-xs font-bold uppercase text-ink-600">Batas Akhir:</span>
            <span class="font-sans text-sm font-bold text-ink">{{ EVENT_DATA.batasPendaftaran }}</span>
          </div>
          <div v-if="isAkademik" class="flex items-center justify-between border-t border-ink/20 pt-2">
            <span class="font-sans text-xs font-bold uppercase text-ink-600">Biaya Pendaftaran:</span>
            <span class="font-sans text-sm font-bold text-ink">Rp100.000 / Tim</span>
          </div>
        </div>

        <a
          v-if="EVENT_DATA.statusPendaftaranBuka && activeFormUrl"
          :href="activeFormUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="mt-6 inline-flex items-center gap-2 rounded-sm border-2 border-ink bg-white px-4 py-2.5 font-sans text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-azure"
        >
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          Buka formulir {{ activeKategoriTab }} di tab baru
        </a>
      </div>

      <div class="mt-10">
        <div
          v-if="!EVENT_DATA.statusPendaftaranBuka || !activeFormUrl"
          class="rounded-sm border-2 border-ink bg-white p-8 text-center shadow-[8px_8px_0_0_#14183A]"
        >
          <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-sm bg-danger text-white">
            <svg class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 class="mt-4 font-display text-2xl font-bold text-ink">Pendaftaran Saat Ini Ditutup</h3>
          <p class="mt-2 font-sans text-sm text-ink-600">
            Periode pendaftaran untuk kompetisi FTJ 2026 belum dibuka atau telah berakhir. Pantau jadwal dan pengumuman terbaru melalui kanal informasi resmi kami.
          </p>
        </div>

        <div
          v-else
          :key="activeKategoriTab"
          class="overflow-hidden rounded-sm border-2 border-ink shadow-[8px_8px_0_0_#14183A]"
        >
          <iframe
            :src="`${activeFormUrl}?embedded=true`"
            width="100%"
            height="900"
            frameborder="0"
            marginheight="0"
            marginwidth="0"
            :title="`Formulir Pendaftaran Lomba ${activeKategoriTab} FTJ 2026`"
            class="block w-full bg-white"
            loading="lazy"
          >
            Memuat formulir pendaftaran…
          </iframe>
        </div>
      </div>
    </div>
  </section>
</template>
