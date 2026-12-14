import { CopyButton } from "@/components/bits";
import { GoLiveChecklist, Lessons, TopNav } from "@/components/Extras";
import { ProjectApp } from "@/components/ProjectApp";
import { PRINCIPLES, PROMPTS } from "@/lib/playbook";

function Heading({ eyebrow, title, lede }: { eyebrow: string; title: string; lede: string }) {
  return (
    <div className="mb-8">
      <p className="text-xs font-bold tracking-widest text-primary">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-muted">{lede}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <TopNav />
      <main>
        <ProjectApp />

        <section id="prinsip" className="bg-bg px-5 py-14 sm:px-10 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <Heading eyebrow="PRINSIP DASAR" title="Tujuh aturan yang dipegang dari awal." lede="Baca sekali di awal proyek. Semua fase mengikuti urutan ini." />
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PRINCIPLES.map(([title, body], i) => (
                <li key={title} className="rounded-2xl border border-line bg-white p-5">
                  <span className="text-sm font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-2 font-bold">{title}</p>
                  <p className="mt-1 text-sm text-muted">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="golive" className="px-5 py-14 sm:px-10 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <Heading eyebrow="CHECKLIST GO-LIVE" title="Sebelum SITE_LIVE dinyalakan." lede="Centang satu per satu. Tersimpan bersama progres proyek." />
            <GoLiveChecklist />
          </div>
        </section>

        <section id="prompt" className="bg-bg px-5 py-14 sm:px-10 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <Heading eyebrow="TEMPLATE PROMPT" title="Satu prompt per fase." lede="Salin, ganti isian dalam kurung siku, kirim, tunggu output disetujui, baru lanjut." />
            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(PROMPTS).map(([id, p]) => (
                <article key={id} className="flex flex-col rounded-2xl border border-line bg-white p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold tracking-widest text-muted">PROMPT {id}</p>
                      <h3 className="mt-1 font-bold">
                        {p.title} <span className="font-normal text-muted">({p.tool})</span>
                      </h3>
                    </div>
                    <CopyButton text={p.text} label="⧉ Salin" />
                  </div>
                  <pre className="mt-3 flex-1 overflow-x-auto rounded-xl bg-bg p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap">
                    {p.text}
                  </pre>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pelajaran" className="px-5 py-14 sm:px-10 lg:py-20">
          <div className="mx-auto max-w-6xl">
            <Heading eyebrow="PELAJARAN" title="Masalah yang pernah terjadi, jadi aturan." lede="Tambahkan baris baru di playbook setiap ada revisi di proyek mana pun." />
            <Lessons />
          </div>
        </section>
      </main>
      <footer className="bg-ink px-5 py-10 text-sm text-white sm:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="font-bold">Playbook Website — panduan umum</p>
          <p className="mt-1 opacity-80">Progres hanya disimpan di browser ini. Membersihkan data situs akan menghapusnya.</p>
        </div>
      </footer>
    </>
  );
}
