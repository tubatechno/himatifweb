<script setup lang="ts">
import { LOMBA_AKADEMIK, LOMBA_NON_AKADEMIK } from '~/data/lomba'
</script>

<template>
  <section id="lomba" class="scroll-mt-20 border-b-2 border-ink bg-mist px-6 py-20 md:py-28">
    <div class="mx-auto max-w-5xl">
      <div class="max-w-2xl">
        <span class="rounded-sm bg-signal px-3 py-1 font-sans text-xs font-bold uppercase tracking-wider text-ink">
          Kompetisi
        </span>
        <h2 class="mt-4 font-display text-4xl font-extrabold text-ink md:text-5xl">
          Cabang Lomba FTJ 2026
        </h2>
        <p class="mt-3 font-sans text-base text-ink-600 md:text-lg">
          Enam cabang lomba dalam dua kategori — Akademik dan Non-Akademik — dirancang untuk mengakomodasi seluruh bakat dan minat mahasiswa.
        </p>
      </div>

      <!-- Akademik -->
      <div class="mt-14">
        <div class="flex items-center gap-3 border-b-2 border-ink pb-4">
          <span class="rounded-sm bg-azure px-3 py-1 font-sans text-xs font-bold uppercase tracking-wider text-white">
            Akademik
          </span>
          <span class="font-sans text-sm font-semibold text-ink-600">
            {{ LOMBA_AKADEMIK.length }} cabang · Teknologi & Pemrograman
          </span>
        </div>

        <div class="mt-6 grid gap-8 md:grid-cols-2">
          <article
            v-for="item in LOMBA_AKADEMIK"
            :key="item.slug"
            class="flex flex-col justify-between rounded-sm border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#14183A] md:p-8"
          >
            <div>
              <div class="flex items-center justify-between border-b-2 border-ink/10 pb-4">
                <span class="rounded-sm bg-azure px-3 py-1 font-sans text-xs font-bold uppercase tracking-wider text-white">
                  Akademik
                </span>
                <span class="font-display text-2xl">{{ item.ikon }}</span>
              </div>

              <div class="mt-4 flex items-center justify-between gap-4">
                <h3 class="font-display text-2xl font-bold text-ink md:text-3xl">
                  {{ item.nama }}
                </h3>
                <img
                  :src="item.slug === 'web-development' ? '/maskot/webdev-laptop.webp' : '/maskot/gamedev-action.webp'"
                  :alt="`Ilustrasi maskot cabang ${item.nama}`"
                  width="400"
                  :height="item.slug === 'web-development' ? 620 : 516"
                  loading="lazy"
                  class="h-20 w-auto shrink-0 object-contain sm:h-24"
                />
              </div>

              <p class="mt-3 font-sans text-base leading-relaxed text-ink/90">
                {{ item.ringkasan }}
              </p>

              <div class="mt-6 border-t border-ink/10 pt-4">
                <h4 class="font-sans text-xs font-bold uppercase tracking-wider text-ink-600">
                  Ketentuan Utama
                </h4>
                <ul class="mt-3 list-disc space-y-2 pl-5 font-sans text-sm leading-relaxed text-ink/90">
                  <li v-for="(poin, idx) in item.juknisSingkat" :key="idx">
                    {{ poin }}
                  </li>
                </ul>
              </div>
            </div>

            <div class="mt-8 border-t border-ink/10 pt-6">
              <NuxtLink
                :to="`/lomba?kategori=${item.kategoriSlug}`"
                class="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-ink px-6 py-3.5 font-sans text-sm font-bold text-white transition-colors hover:bg-azure focus:outline-none focus-visible:ring-4 focus-visible:ring-azure/40"
              >
                <span>Lihat Juknis & Daftar</span>
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </NuxtLink>
            </div>
          </article>
        </div>
      </div>

      <!-- Non-Akademik -->
      <div class="mt-16">
        <div class="flex items-center gap-3 border-b-2 border-ink pb-4">
          <span class="rounded-sm bg-coral px-3 py-1 font-sans text-xs font-bold uppercase tracking-wider text-ink">
            Non-Akademik
          </span>
          <span class="font-sans text-sm font-semibold text-ink-600">
            {{ LOMBA_NON_AKADEMIK.length }} cabang · Olahraga & Esport
          </span>
        </div>

        <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="item in LOMBA_NON_AKADEMIK"
            :key="item.slug"
            class="flex flex-col rounded-sm border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_#14183A]"
          >
            <div class="flex items-center justify-between border-b-2 border-ink/10 pb-3">
              <span class="rounded-sm bg-coral px-2.5 py-1 font-sans text-xs font-bold uppercase tracking-wider text-ink">
                Non-Akademik
              </span>
              <span class="font-display text-xl">{{ item.ikon }}</span>
            </div>

            <h3 class="mt-4 font-display text-lg font-bold text-ink">
              {{ item.nama }}
            </h3>

            <p class="mt-2 flex-1 font-sans text-sm leading-relaxed text-ink/80">
              {{ item.ringkasan }}
            </p>

            <div class="mt-5">
              <NuxtLink
                v-if="item.kategoriSlug"
                :to="`/lomba?kategori=${item.kategoriSlug}`"
                class="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-ink px-4 py-2.5 font-sans text-xs font-bold text-white transition-colors hover:bg-azure focus:outline-none focus-visible:ring-4 focus-visible:ring-azure/40"
              >
                <span>Lihat Juknis &amp; Daftar</span>
                <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </NuxtLink>
              <NuxtLink
                v-else
                :to="`/lomba?kategori=${item.slug}#daftar`"
                class="inline-flex w-full items-center justify-center gap-2 rounded-sm border-2 border-ink bg-mist px-4 py-2 font-sans text-xs font-bold text-ink transition-colors hover:bg-ink hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-azure/40"
              >
                <span>Daftar Sekarang</span>
                <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="square" stroke-linejoin="miter" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </NuxtLink>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
