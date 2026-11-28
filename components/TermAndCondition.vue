<script setup lang="ts">
import { CATEGORIES } from '~/types/registration'
import { JUKNIS, JUKNIS_NON_AKADEMIK } from '~/data/juknis'
import { LOMBA_NON_AKADEMIK } from '~/data/lomba'

type KategoriTab = 'Akademik' | 'Non-Akademik'

const KATEGORI_TABS: { key: KategoriTab; label: string; ikon: string }[] = [
  { key: 'Akademik', label: 'Akademik', ikon: '🎓' },
  { key: 'Non-Akademik', label: 'Non-Akademik', ikon: '🏆' }
]

const kategoriAktif = useActiveKategoriTab()
const active = useActiveCategory()
const activeNonAkademik = useActiveNonAkademik()
const tabs = ref<HTMLButtonElement[]>([])
const nonAkademikTabs = ref<HTMLButtonElement[]>([])

const selectedNonAkademik = computed(
  () => LOMBA_NON_AKADEMIK.find((item) => item.slug === activeNonAkademik.value) || LOMBA_NON_AKADEMIK[0]
)

const activeContent = computed(() =>
  kategoriAktif.value === 'Akademik'
    ? JUKNIS[active.value]
    : JUKNIS_NON_AKADEMIK[activeNonAkademik.value] || null
)

const activePanelKey = computed(() =>
  kategoriAktif.value === 'Akademik'
    ? `akademik-${active.value}`
    : `non-akademik-${activeNonAkademik.value}`
)

const onKeyAkademik = (e: KeyboardEvent, i: number) => {
  const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
  if (!step) return
  e.preventDefault()
  const next = (i + step + CATEGORIES.length) % CATEGORIES.length
  active.value = CATEGORIES[next]
  nextTick(() => tabs.value[next]?.focus())
}

const onKeyNonAkademik = (e: KeyboardEvent, i: number) => {
  const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
  if (!step) return
  e.preventDefault()
  const next = (i + step + LOMBA_NON_AKADEMIK.length) % LOMBA_NON_AKADEMIK.length
  activeNonAkademik.value = LOMBA_NON_AKADEMIK[next].slug
  nextTick(() => nonAkademikTabs.value[next]?.focus())
}
</script>

<template>
  <section id="juknis" class="scroll-mt-20 border-b-2 border-ink bg-mist px-6 py-16 md:py-24">
    <div class="mx-auto max-w-5xl">
      <div class="max-w-2xl">
        <span class="rounded-sm bg-azure px-3 py-1 font-sans text-xs font-bold uppercase tracking-wider text-white">
          TOR & Petunjuk Teknis
        </span>
        <h2 class="mt-4 font-display text-4xl font-extrabold text-ink md:text-5xl">
          TOR, Syarat & Ketentuan Lomba
        </h2>
        <p class="mt-3 font-sans text-base text-ink-600 md:text-lg">
          Pilih kategori lomba, lalu pilih cabang untuk membaca TOR dan petunjuk teknis lengkap bagi peserta.
        </p>
      </div>

      <!-- Level 1: Akademik | Non-Akademik -->
      <div class="mt-10 inline-flex rounded-sm border-2 border-ink" role="tablist" aria-label="Kategori Lomba">
        <button
          v-for="k in KATEGORI_TABS"
          :key="k.key"
          type="button"
          role="tab"
          :aria-selected="kategoriAktif === k.key"
          :class="[
            'flex items-center gap-2 px-5 py-2.5 font-sans text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-azure first:rounded-l-sm last:rounded-r-sm',
            kategoriAktif === k.key
              ? (k.key === 'Akademik' ? 'bg-azure text-white' : 'bg-coral text-ink')
              : 'bg-white text-ink hover:bg-ink/5'
          ]"
          @click="kategoriAktif = k.key"
        >
          <span>{{ k.ikon }}</span>
          <span>{{ k.label }}</span>
        </button>
      </div>

      <!-- Level 2: Cabang sesuai kategori -->
      <div class="pt-8">
        <div
          v-if="kategoriAktif === 'Akademik'"
          role="tablist"
          aria-label="Cabang Akademik"
          class="flex flex-wrap border-b-2 border-ink"
        >
          <button
            v-for="(c, i) in CATEGORIES"
            :id="`tab-${i}`"
            :key="c"
            ref="tabs"
            type="button"
            role="tab"
            aria-controls="panel-juknis"
            :aria-selected="active === c"
            :tabindex="active === c ? 0 : -1"
            :class="[
              'px-5 py-3 font-sans text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-azure md:px-8 md:text-base',
              active === c ? 'bg-ink text-white' : 'text-ink hover:bg-ink/10'
            ]"
            @click="active = c"
            @keydown="onKeyAkademik($event, i)"
          >
            {{ c }}
          </button>
        </div>

        <div
          v-else
          role="tablist"
          aria-label="Cabang Non-Akademik"
          class="flex flex-wrap border-b-2 border-ink"
        >
          <button
            v-for="(item, i) in LOMBA_NON_AKADEMIK"
            :id="`tab-non-${item.slug}`"
            :key="item.slug"
            ref="nonAkademikTabs"
            type="button"
            role="tab"
            aria-controls="panel-juknis"
            :aria-selected="activeNonAkademik === item.slug"
            :tabindex="activeNonAkademik === item.slug ? 0 : -1"
            :class="[
              'flex items-center gap-2 px-4 py-3 font-sans text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-azure md:px-6 md:text-base',
              activeNonAkademik === item.slug ? 'bg-ink text-white' : 'text-ink hover:bg-ink/10'
            ]"
            @click="activeNonAkademik = item.slug"
            @keydown="onKeyNonAkademik($event, i)"
          >
            <span>{{ item.ikon }}</span>
            <span>{{ item.nama }}</span>
            <span
              v-if="!JUKNIS_NON_AKADEMIK[item.slug]"
              :class="[
                'rounded-sm px-1.5 py-0.5 text-[10px] font-bold uppercase',
                activeNonAkademik === item.slug ? 'bg-white/20 text-white' : 'bg-ink/10 text-ink-600'
              ]"
            >
              Menyusul
            </span>
          </button>
        </div>

        <!-- Panel Konten Terpadu -->
        <Transition name="tab" mode="out-in">
          <div
            v-if="activeContent"
            :key="activePanelKey"
            id="panel-juknis"
            role="tabpanel"
            tabindex="0"
            class="pt-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-azure"
          >
            <p class="max-w-3xl font-sans text-lg font-medium text-ink">
              {{ activeContent.ringkasan }}
            </p>

            <!-- Sorotan -->
            <div v-if="activeContent.sorotan?.length" class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div
                v-for="item in activeContent.sorotan"
                :key="item.label"
                class="rounded-sm border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#14183A]"
              >
                <span class="block font-sans text-xs font-bold uppercase tracking-wider text-ink-600">
                  {{ item.label }}
                </span>
                <span class="mt-1.5 block font-display text-base font-bold leading-snug text-ink">
                  {{ item.nilai }}
                </span>
              </div>
            </div>

            <!-- Navigasi cepat -->
            <nav
              v-if="activeContent.tor || activeContent.pasal?.length || activeContent.lampiran"
              aria-label="Navigasi Bagian Dokumen"
              class="mt-6 flex flex-wrap gap-2"
            >
              <a
                v-if="activeContent.tor"
                href="#tor-peserta"
                class="rounded-sm border-2 border-ink bg-signal px-3.5 py-1.5 font-sans text-xs font-bold text-ink transition-colors hover:bg-ink hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-azure"
              >
                Bagian A: TOR Peserta
              </a>
              <a
                v-if="activeContent.pasal?.length"
                href="#juknis-lengkap"
                class="rounded-sm border-2 border-ink bg-white px-3.5 py-1.5 font-sans text-xs font-bold text-ink transition-colors hover:bg-ink hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-azure"
              >
                {{ activeContent.tor ? `Bagian B: Juknis Lengkap (Pasal 1–${activeContent.pasal.length})` : 'Ketentuan & Mekanisme Pertandingan' }}
              </a>
              <a
                v-if="activeContent.lampiran"
                href="#lampiran-referensi"
                class="rounded-sm border-2 border-ink bg-white px-3.5 py-1.5 font-sans text-xs font-bold text-ink transition-colors hover:bg-ink hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-azure"
              >
                Lampiran: Referensi & Inspirasi
              </a>
            </nav>

            <!-- Kartu ringkasan bagian -->
            <div class="mt-8 grid gap-6 md:grid-cols-3">
              <article
                v-for="b in activeContent.bagian"
                :key="b.judul"
                class="rounded-sm border-2 border-ink bg-white p-6 shadow-[4px_4px_0_0_#14183A]"
              >
                <h3 class="font-display text-xl font-bold text-ink">{{ b.judul }}</h3>
                <ul class="mt-4 list-disc space-y-2 pl-5 font-sans text-sm leading-relaxed text-ink/90">
                  <li v-for="t in b.butir" :key="t">{{ t }}</li>
                </ul>
              </article>
            </div>

            <!-- TOR Peserta -->
            <section
              v-if="activeContent.tor"
              id="tor-peserta"
              class="scroll-mt-24 mt-12 rounded-sm border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#14183A] md:p-8"
            >
              <div class="border-b-2 border-ink/15 pb-5">
                <span class="rounded-sm bg-signal px-2.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-ink">
                  Bagian A · Term of Reference
                </span>
                <h3 class="mt-3 font-display text-2xl font-extrabold text-ink md:text-3xl">{{ activeContent.tor.judul }}</h3>
                <p class="mt-1 font-sans text-sm font-semibold text-ink-600">{{ activeContent.tor.penyelenggara }}</p>
                <p class="mt-3 inline-block rounded-sm border-2 border-ink bg-mist px-3.5 py-2 font-sans text-sm font-bold text-ink">
                  Tema: “{{ activeContent.tor.tema }}”
                </p>
              </div>

              <div class="mt-6 grid gap-8 md:grid-cols-2">
                <div class="space-y-6">
                  <div>
                    <h4 class="font-display text-lg font-bold text-ink">1. Latar Belakang</h4>
                    <div class="mt-2 space-y-2.5 font-sans text-sm leading-relaxed text-ink/90">
                      <p v-for="(p, idx) in activeContent.tor.latarBelakang" :key="idx">{{ p }}</p>
                    </div>
                  </div>
                  <div>
                    <h4 class="font-display text-lg font-bold text-ink">2. Tujuan Kegiatan</h4>
                    <ol class="mt-2 list-decimal space-y-1.5 pl-5 font-sans text-sm leading-relaxed text-ink/90">
                      <li v-for="item in activeContent.tor.tujuan" :key="item">{{ item }}</li>
                    </ol>
                  </div>
                </div>
                <div class="space-y-6">
                  <div>
                    <h4 class="font-display text-lg font-bold text-ink">3. Sasaran Peserta</h4>
                    <ul class="mt-2 list-disc space-y-1.5 pl-5 font-sans text-sm leading-relaxed text-ink/90">
                      <li v-for="item in activeContent.tor.sasaran" :key="item">{{ item }}</li>
                    </ul>
                  </div>
                  <div>
                    <h4 class="font-display text-lg font-bold text-ink">4. Bentuk Kegiatan</h4>
                    <p class="mt-2 font-sans text-sm leading-relaxed text-ink/90">{{ activeContent.tor.bentukKegiatan }}</p>
                  </div>
                  <div>
                    <h4 class="font-display text-lg font-bold text-ink">5. Output yang Diharapkan</h4>
                    <ul class="mt-2 list-disc space-y-1.5 pl-5 font-sans text-sm leading-relaxed text-ink/90">
                      <li v-for="item in activeContent.tor.output" :key="item">{{ item }}</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div class="mt-8 border-t-2 border-ink/15 pt-6">
                <h4 class="font-display text-lg font-bold text-ink">6. Lini Masa & Tahapan Peserta</h4>
                <div class="mt-4 overflow-x-auto rounded-sm border-2 border-ink">
                  <table class="w-full border-collapse text-left font-sans text-sm">
                    <thead class="bg-ink text-white">
                      <tr>
                        <th class="border-b-2 border-ink px-4 py-3 font-bold">Tahapan</th>
                        <th class="border-b-2 border-ink px-4 py-3 font-bold">Tanggal</th>
                        <th class="border-b-2 border-ink px-4 py-3 font-bold">Keterangan</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr
                        v-for="(row, idx) in activeContent.tor.jadwal"
                        :key="row.tahapan"
                        :class="idx % 2 === 0 ? 'bg-white' : 'bg-mist'"
                      >
                        <td class="border-t border-ink/15 px-4 py-3 font-semibold text-ink">{{ row.tahapan }}</td>
                        <td class="border-t border-ink/15 px-4 py-3 font-medium text-ink whitespace-nowrap">{{ row.tanggal }}</td>
                        <td class="border-t border-ink/15 px-4 py-3 text-ink/90">{{ row.keterangan }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <!-- Juknis / Ketentuan Lengkap -->
            <section v-if="activeContent.pasal?.length" id="juknis-lengkap" class="scroll-mt-24 mt-12 space-y-6">
              <div>
                <span class="rounded-sm bg-azure px-2.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-white">
                  {{ activeContent.tor ? 'Bagian B · Petunjuk Teknis' : 'TOR & Ketentuan Peserta' }}
                </span>
                <h3 class="mt-3 font-display text-2xl font-extrabold text-ink md:text-3xl">
                  {{ activeContent.tor ? 'Petunjuk Teknis Lengkap Peserta' : `Ketentuan Lengkap ${selectedNonAkademik.nama}` }}
                </h3>
              </div>

              <div class="space-y-6">
                <article
                  v-for="pasal in activeContent.pasal"
                  :key="pasal.nomor"
                  class="rounded-sm border-2 border-ink bg-white p-6 shadow-[4px_4px_0_0_#14183A]"
                >
                  <div class="flex flex-wrap items-center gap-3 border-b-2 border-ink/10 pb-3">
                    <span class="rounded-sm bg-ink px-2.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-white">
                      {{ pasal.nomor }}
                    </span>
                    <h4 class="font-display text-xl font-bold text-ink">{{ pasal.judul }}</h4>
                  </div>
                  <div v-if="pasal.paragraf?.length" class="mt-4 space-y-2 font-sans text-sm leading-relaxed text-ink/90">
                    <p v-for="(p, idx) in pasal.paragraf" :key="idx">{{ p }}</p>
                  </div>
                  <ol
                    v-if="pasal.butir?.length"
                    class="mt-4 list-decimal space-y-2 pl-5 font-sans text-sm leading-relaxed text-ink/90"
                  >
                    <li v-for="item in pasal.butir" :key="item">{{ item }}</li>
                  </ol>
                  <div v-if="pasal.subbagian?.length" class="mt-5 grid gap-5 md:grid-cols-2">
                    <div
                      v-for="sub in pasal.subbagian"
                      :key="sub.judul"
                      class="rounded-sm border border-ink/20 bg-mist p-4"
                    >
                      <h5 class="font-display text-base font-bold text-ink">{{ sub.judul }}</h5>
                      <ol class="mt-2.5 list-decimal space-y-1.5 pl-5 font-sans text-sm leading-relaxed text-ink/90">
                        <li v-for="item in sub.butir" :key="item">{{ item }}</li>
                      </ol>
                    </div>
                  </div>
                  <div v-if="pasal.tabel" class="mt-5 overflow-x-auto rounded-sm border-2 border-ink">
                    <table class="w-full border-collapse text-left font-sans text-sm">
                      <thead class="bg-ink text-white">
                        <tr>
                          <th v-for="kol in pasal.tabel.kolom" :key="kol" class="border-b-2 border-ink px-4 py-2.5 font-bold">{{ kol }}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr
                          v-for="(baris, rIdx) in pasal.tabel.baris"
                          :key="rIdx"
                          :class="rIdx % 2 === 0 ? 'bg-white' : 'bg-mist'"
                        >
                          <td
                            v-for="(sel, cIdx) in baris"
                            :key="cIdx"
                            :class="['border-t border-ink/15 px-4 py-2.5', cIdx === 0 ? 'font-semibold text-ink' : 'text-ink/90']"
                          >
                            {{ sel }}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p
                    v-if="pasal.catatan"
                    class="mt-4 rounded-sm border-l-4 border-coral bg-mist px-4 py-2.5 font-sans text-sm font-medium text-ink"
                  >
                    {{ pasal.catatan }}
                  </p>
                </article>
              </div>
            </section>

            <!-- Lampiran -->
            <section
              v-if="activeContent.lampiran"
              id="lampiran-referensi"
              class="scroll-mt-24 mt-12 rounded-sm border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#14183A] md:p-8"
            >
              <span class="rounded-sm bg-coral px-2.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-ink">Lampiran</span>
              <h3 class="mt-3 font-display text-2xl font-extrabold text-ink">{{ activeContent.lampiran.judul }}</h3>
              <p class="mt-3 rounded-sm border-2 border-ink bg-signal/25 p-4 font-sans text-sm leading-relaxed text-ink">
                {{ activeContent.lampiran.pengantar }}
              </p>

              <div class="mt-6 overflow-x-auto rounded-sm border-2 border-ink">
                <table class="w-full border-collapse text-left font-sans text-sm">
                  <thead class="bg-ink text-white">
                    <tr>
                      <th class="border-b-2 border-ink px-4 py-3 font-bold">Kategori</th>
                      <th class="border-b-2 border-ink px-4 py-3 font-bold">Referensi</th>
                      <th class="border-b-2 border-ink px-4 py-3 font-bold">Tautan</th>
                      <th class="border-b-2 border-ink px-4 py-3 font-bold">Yang Dapat Dipelajari</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr
                      v-for="(refItem, idx) in activeContent.lampiran.referensi"
                      :key="refItem.nama"
                      :class="idx % 2 === 0 ? 'bg-white' : 'bg-mist'"
                    >
                      <td class="border-t border-ink/15 px-4 py-3 font-semibold text-ink-600">{{ refItem.kategori }}</td>
                      <td class="border-t border-ink/15 px-4 py-3 font-semibold text-ink">{{ refItem.nama }}</td>
                      <td class="border-t border-ink/15 px-4 py-3">
                        <a
                          v-if="refItem.url"
                          :href="refItem.url"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="font-semibold text-azure underline underline-offset-2 hover:text-ink"
                        >
                          {{ refItem.tautan }}
                        </a>
                        <span v-else class="text-ink/80">{{ refItem.tautan }}</span>
                      </td>
                      <td class="border-t border-ink/15 px-4 py-3 text-ink/90">{{ refItem.catatan }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div class="mt-6 grid gap-6 md:grid-cols-2">
                <div class="rounded-sm border border-ink/20 bg-mist p-5">
                  <h4 class="font-display text-lg font-bold text-ink">Ide Fitur yang Dapat Dikembangkan</h4>
                  <ul class="mt-3 list-disc space-y-1.5 pl-5 font-sans text-sm leading-relaxed text-ink/90">
                    <li v-for="ide in activeContent.lampiran.ideFitur" :key="ide">{{ ide }}</li>
                  </ul>
                </div>
                <div class="rounded-sm border border-ink/20 bg-mist p-5">
                  <h4 class="font-display text-lg font-bold text-ink">Catatan Penting</h4>
                  <ol class="mt-3 list-decimal space-y-1.5 pl-5 font-sans text-sm leading-relaxed text-ink/90">
                    <li v-for="cat in activeContent.lampiran.catatan" :key="cat">{{ cat }}</li>
                  </ol>
                </div>
              </div>
            </section>
          </div>

          <!-- Placeholder cabang Non-Akademik yang belum punya juknis lengkap -->
          <div
            v-else
            :key="activePanelKey"
            id="panel-juknis"
            role="tabpanel"
            tabindex="0"
            class="pt-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-azure"
          >
            <div class="rounded-sm border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#14183A] md:p-8">
              <div class="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink/10 pb-4">
                <div class="flex items-center gap-3">
                  <span class="font-display text-3xl">{{ selectedNonAkademik.ikon }}</span>
                  <div>
                    <span class="rounded-sm bg-coral px-2.5 py-0.5 font-sans text-xs font-bold uppercase tracking-wider text-ink">
                      Non-Akademik
                    </span>
                    <h3 class="mt-1 font-display text-2xl font-extrabold text-ink">
                      {{ selectedNonAkademik.nama }}
                    </h3>
                  </div>
                </div>
                <span class="rounded-sm border-2 border-ink bg-mist px-3 py-1 font-sans text-xs font-bold uppercase tracking-wider text-ink">
                  Juknis Menyusul
                </span>
              </div>

              <p class="mt-4 max-w-3xl font-sans text-base leading-relaxed text-ink/90">
                {{ selectedNonAkademik.ringkasan }}
              </p>

              <ul class="mt-5 list-disc space-y-2 pl-5 font-sans text-sm leading-relaxed text-ink/90">
                <li v-for="poin in selectedNonAkademik.juknisSingkat" :key="poin">{{ poin }}</li>
              </ul>

              <div class="mt-6 rounded-sm border-2 border-dashed border-ink/30 bg-mist p-4 font-sans text-sm font-medium text-ink-600">
                Petunjuk teknis lengkap dan jadwal pertandingan cabang <strong>{{ selectedNonAkademik.nama }}</strong> akan diinformasikan panitia menyusul. Pendaftaran tim dapat dilakukan melalui formulir Non-Akademik di bagian bawah halaman ini.
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tab-enter-active,
.tab-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.tab-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.tab-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
@media (prefers-reduced-motion: reduce) {
  .tab-enter-active,
  .tab-leave-active {
    transition: none;
  }
}
</style>
