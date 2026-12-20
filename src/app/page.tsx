"use client";

import { AudioLines, Clock3, Headphones, Heart, MapPin, Music2, Radio, RadioTower, ShieldCheck, Sparkles, Waves, ArrowUpRight } from "lucide-react";
import CommunityHub from "@/components/community-hub";

const schedule = [
  { time: "08:00", title: "Güne Türküyle Başla", detail: "Anadolu'dan günaydın", tag: "Sabah" },
  { time: "12:00", title: "Memleketin Sesi", detail: "Yörelerden seçmeler", tag: "Gündüz" },
  { time: "18:00", title: "Akşam Meydanı", detail: "İstekler ve sohbet", tag: "Akşam" },
  { time: "21:00", title: "Gece Yolculuğu", detail: "Sakin ezgiler", tag: "Gece" },
];

const music = [
  { title: "İzmir Marşı", artist: "Türk marşı · ortak hafıza", mood: "Cumhuriyet · coşku", duration: "Dinleme kaynağı", url: "https://www.youtube.com/results?search_query=%C4%B0zmir+Mar%C5%9F%C4%B1", license: "Harici dinleme", note: "Kayıt ve icra hakları ilgili hak sahiplerine aittir; sitede ses dosyası barındırılmaz." },
  { title: "Gençlik Marşı", artist: "Geleneksel marş", mood: "Birlik · umut", duration: "Dinleme kaynağı", url: "https://www.youtube.com/results?search_query=Gen%C3%A7lik+Mar%C5%9F%C4%B1", license: "Harici dinleme", note: "Kayıt ve icra hakları ilgili hak sahiplerine aittir; sitede ses dosyası barındırılmaz." },
  { title: "Çanakkale Türküsü", artist: "Anadolu halk ezgisi", mood: "Tarih · hatıra", duration: "Dinleme kaynağı", url: "https://www.youtube.com/results?search_query=%C3%87anakkale+T%C3%BCrk%C3%BCs%C3%BC", license: "Harici dinleme", note: "Kayıt ve icra hakları ilgili hak sahiplerine aittir; sitede ses dosyası barındırılmaz." },
  { title: "Edirne'nin Ardı Bayler", artist: "Edirne / Rumeli türküsü", mood: "Edirne · yöresel", duration: "Dinleme kaynağı", url: "https://www.youtube.com/watch?v=8qWN5RWsJVI", license: "Harici dinleme", note: "Edirne repertuvarından; bağlantı harici dinleme sayfasını açar." },
  { title: "Yüksek Yüksek Tepelere", artist: "Trakya / Rumeli türküsü", mood: "Trakya · gelenek", duration: "Dinleme kaynağı", url: "https://www.youtube.com/watch?v=U6798CopBuU", license: "Harici dinleme", note: "Yöresel repertuvar kaydı; bağlantı harici dinleme sayfasını açar." },
  { title: "Kızılcıklar Oldu Mu", artist: "Edirne türküsü", mood: "Edirne · halk müziği", duration: "Dinleme kaynağı", url: "https://www.youtube.com/results?search_query=K%C4%B1z%C4%B1lc%C4%B1klar+Oldu+Mu", license: "Harici dinleme", note: "Edirne repertuvarından; bağlantı harici dinleme sayfasını açar." },
  { title: "Alişimin Kaşları Kare", artist: "Edirne / Rumeli türküsü", mood: "Rumeli · gelenek", duration: "Dinleme kaynağı", url: "https://www.youtube.com/watch?v=H6zR_hzOq7Y", license: "Harici dinleme", note: "Yöresel repertuvar kaydı; bağlantı harici dinleme sayfasını açar." },
  { title: "Kavak Kavağa Yaslanır", artist: "Edirne türküsü", mood: "Edirne · halk müziği", duration: "Dinleme kaynağı", url: "https://www.youtube.com/watch?v=r9jGQBhPfmI", license: "Harici dinleme", note: "Edirne repertuvarından; bağlantı harici dinleme sayfasını açar." },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10" style={{ background: "radial-gradient(ellipse at 12% 5%, rgba(225,29,72,.18), transparent 34%), radial-gradient(ellipse at 88% 32%, rgba(245,158,11,.10), transparent 32%), linear-gradient(180deg,#080e1b 0%,#0b1424 52%,#080e1b 100%)" }} />
      <header className="sticky top-0 z-30 border-b border-white/[.08] bg-[#080e1b]/85 backdrop-blur-xl">
        <div className="shell flex min-h-[76px] items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 no-underline">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-rose-500 to-rose-700 shadow-lg shadow-rose-950/40"><AudioLines size={24} /></div>
            <div><div className="text-[15px] font-black tracking-[.08em]">ANADOLU <span className="text-rose-400">MEYDANI</span></div><div className="mt-0.5 text-[9px] tracking-[.28em] text-slate-500">TRAKYA'DAN ANADOLU'YA</div></div>
          </a>
          <nav className="hidden items-center gap-7 text-[13px] font-medium text-slate-300 md:flex">
            <a className="transition hover:text-amber-300" href="#radyo">Radyo</a><a className="transition hover:text-amber-300" href="#arsiv">Müzik arşivi</a><a className="transition hover:text-amber-300" href="#program">Yayın akışı</a><a className="transition hover:text-amber-300" href="#topluluk">Meydan</a>
          </nav>
          <a href="#topluluk" className="rounded-full border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-xs font-bold text-rose-200 transition hover:bg-rose-500/20">Meydana katıl <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <section className="shell relative grid gap-12 pb-16 pt-14 md:grid-cols-[1.04fr_.96fr] md:items-center md:pb-24 md:pt-24">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/[.07] px-4 py-2 text-[10px] font-bold tracking-[.2em] text-amber-200"><Sparkles size={13} /> HER YÖREDEN, TEK MEYDANDAN</div>
          <h1 className="max-w-2xl text-[clamp(2.7rem,6vw,5.3rem)] font-black leading-[1.02] tracking-[-.055em]">Memleketin sesi<br /><span className="bg-gradient-to-r from-rose-300 via-amber-200 to-rose-300 bg-clip-text text-transparent">burada buluşur.</span></h1>
          <p className="mt-7 max-w-lg text-[15px] leading-8 text-slate-400">Trakya'dan Anadolu'ya türküler, hikâyeler ve memleket hasreti. Aynı frekansta, aynı meydanda.</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#radyo" className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-3.5 text-sm font-bold shadow-lg shadow-rose-950/40 transition hover:-translate-y-0.5 hover:bg-rose-500"><Radio size={17} /> Radyoyu keşfet</a><a href="#arsiv" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.04] px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-amber-300/30"><Music2 size={17} /> Türkülerimiz</a></div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-500"><span className="flex items-center gap-2"><MapPin size={14} className="text-rose-300" /> Türkiye'nin dört bir yanından</span><span className="flex items-center gap-2"><Heart size={14} className="text-rose-300" /> Bağımsız topluluk</span></div>
        </div>
        <div id="radyo" className="glass relative overflow-hidden rounded-[32px] p-6 shadow-2xl shadow-black/20 sm:p-8">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-rose-500/10 blur-3xl" />
          <div className="relative flex items-center justify-between"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-slate-400"><RadioTower size={15} className="text-rose-300" /> Anadolu Meydanı Radyo</div><span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1.5 text-[10px] font-bold text-amber-200">Hazırlanıyor</span></div>
          <div className="relative flex flex-col items-center py-8">
            <div className="vinyl relative h-56 w-56 rounded-full sm:h-64 sm:w-64"><div className="absolute inset-[12%] rounded-full border border-white/10" /><div className="absolute inset-[23%] rounded-full border border-white/10" /><div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center"><AudioLines className="mx-auto text-white" size={29} /><span className="mt-2 block text-[9px] font-black tracking-[.24em]">ORTAK SESİMİZ</span></div></div>
            <div className="mt-7 text-center"><div className="text-xl font-black">Sesimiz hiç kesilmesin.</div><p className="mt-2 text-xs text-slate-500">Sürekli yayın sunucusu kurulumu bekleniyor.</p></div>
            <div className="equalizer mt-5 flex h-7 items-center gap-1">{Array.from({ length: 22 }, (_, i) => <span key={i} style={{ height: 7 + (i * 11 % 20) }} />)}</div>
          </div>
          <div className="relative grid grid-cols-2 gap-3 border-t border-white/[.08] pt-5"><div className="rounded-2xl bg-white/[.035] p-4"><Headphones size={18} className="mb-2 text-amber-200" /><div className="text-lg font-black">—</div><div className="text-[11px] text-slate-500">Canlı dinleyici</div></div><div className="rounded-2xl bg-white/[.035] p-4"><Clock3 size={18} className="mb-2 text-amber-200" /><div className="text-lg font-black">7/24</div><div className="text-[11px] text-slate-500">Hedef yayın düzeni</div></div></div>
          <p className="relative mt-4 text-[11px] leading-5 text-slate-500">Bu oynatıcı henüz canlı akışa bağlı değil. Gerçek yayın hazır olmadan canlı ibaresi veya dinleyici sayısı gösterilmez.</p>
        </div>
      </section>

      <section id="arsiv" className="border-y border-white/[.06] bg-white/[.018] py-16 md:py-20">
        <div className="shell">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="text-[10px] font-black tracking-[.24em] text-amber-200">TRAKYA'DAN ANADOLU'YA EZGİLER</div><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Türkülerimiz ve marşlarımız</h2><p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">Millî marşlar, Edirne ve Keşan çevresinin türküleri, Rumeli ezgileri ve Anadolu'nun ortak hafızası. Dinleme bağlantıları ilgili kaynaklara yönlendirir.</p></div><a href="https://www.edirne.com.tr/en/get-to-know-edirne/edirne-folk-songs" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-bold text-amber-200 hover:text-amber-100">Edirne türküleri <ArrowUpRight size={14} /></a></div>
          <div className="grid gap-4 md:grid-cols-3">
            {music.map((track, index) => <article key={track.title} className="glass group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-300/25">
              <div className="flex items-center justify-between"><div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-rose-500/20 to-amber-300/10 text-amber-200"><Waves size={20} /></div><span className="rounded-full border border-emerald-300/20 bg-emerald-300/[.07] px-2.5 py-1 text-[9px] font-bold text-emerald-200">{track.license}</span></div>
              <div className="mt-6 flex items-start justify-between gap-3"><div><h3 className="text-lg font-black">{track.title}</h3><p className="mt-1 text-xs text-slate-400">{track.artist}</p></div><span className="pt-1 text-xs tabular-nums text-slate-500">{track.duration}</span></div>
              <div className="mt-4 flex items-center justify-between border-t border-white/[.07] pt-4"><span className="text-[10px] text-slate-500">{track.mood}</span><a href={track.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200 transition group-hover:text-amber-100">Kaynağı aç <ArrowUpRight size={13} /></a></div>
              <p className="mt-3 text-[10px] leading-5 text-slate-500">{track.note}. FMA'daki eser sayfasından dosyayı indir.</p>
            </article>)}
          </div>
          <div className="mt-6 rounded-2xl border border-amber-300/15 bg-amber-300/[.045] p-4 text-xs leading-6 text-slate-400"><ShieldCheck className="mr-2 inline text-amber-200" size={15} /> Bu bölüm kaynaklı dinleme rehberidir; harici kayıtlar hak sahiplerinin platformlarında açılır. Bir eseri kendi sunucumuzda yayımlamak için ayrıca uygun kayıt ve yayın izni gerekir.</div>
        </div>
      </section>

      <section id="program" className="shell py-16 md:py-20">
        <div className="mb-8 flex items-end justify-between"><div><div className="text-[10px] font-black tracking-[.24em] text-amber-200">GÜNÜN RİTMİ</div><h2 className="mt-3 text-3xl font-black sm:text-4xl">Yayın akışı</h2></div><span className="hidden text-xs text-slate-500 sm:block">Örnek program planı</span></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{schedule.map((item) => <article key={item.time} className="glass rounded-2xl p-5 transition hover:-translate-y-1 hover:border-amber-300/25"><div className="flex items-center justify-between"><span className="text-2xl font-black tabular-nums text-amber-200">{item.time}</span><span className="rounded-full bg-white/[.05] px-2.5 py-1 text-[9px] text-slate-500">{item.tag}</span></div><h3 className="mt-5 font-bold">{item.title}</h3><p className="mt-1 text-xs text-slate-500">{item.detail}</p></article>)}</div>
      </section>

      <section id="topluluk" className="shell py-12 md:py-16"><div className="mb-8 max-w-2xl"><div className="text-[10px] font-black tracking-[.24em] text-rose-300">AYNI MEYDANDAYIZ</div><h2 className="mt-3 text-3xl font-black sm:text-4xl">Memleketin neresi olursa olsun,<br /><span className="text-amber-200">sohbetimiz ortak.</span></h2><p className="mt-4 text-sm leading-7 text-slate-400">Rumuzunla katıl, memleketini paylaş, sohbet et ve sıradaki şarkıyı iste.</p></div><CommunityHub /></section>

      <footer className="mt-12 border-t border-white/[.08]"><div className="shell flex flex-col gap-4 py-9 sm:flex-row sm:items-center sm:justify-between"><div><div className="font-black tracking-[.12em]">ANADOLU <span className="text-rose-400">MEYDANI</span></div><div className="mt-1 text-xs text-slate-500">Trakya'dan Anadolu'ya Ortak Sesimiz.</div></div><div className="text-[11px] text-slate-600">Bağımsız topluluk ve internet radyosu projesi · 2026</div></div></footer>
    </main>
  );
}
