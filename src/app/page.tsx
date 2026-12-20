"use client";

import { useMemo, useState } from "react";
import { AudioLines, Radio, Play, Pause, MessageCircle, Music2, MapPin, Send, Headphones, RadioTower, ShieldCheck, Clock3, Menu } from "lucide-react";

const initialMessages = [
  { name: "Merve", place: "Keşan", message: "Herkese Trakya'dan selamlar! 🌾" },
  { name: "Ali", place: "Sivas", message: "Sıradaki parça için bir Neşet Ertaş isteğim var." },
  { name: "Deniz", place: "İzmir", message: "Bu meydanda buluşmak çok güzel." }
];

const schedule = [
  { time: "08:00", title: "Güne Türküyle Başla", detail: "Anadolu'dan günaydın" },
  { time: "12:00", title: "Memleketin Sesi", detail: "Yörelerden seçmeler" },
  { time: "18:00", title: "Akşam Meydanı", detail: "İstekler ve sohbet" },
  { time: "21:00", title: "Gece Yolculuğu", detail: "Sakin ezgiler" }
];

export default function Home() {
  const [playing, setPlaying] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [nickname, setNickname] = useState("Misafir");
  const [place, setPlace] = useState("Memleketim");
  const [menuOpen, setMenuOpen] = useState(false);
  const listenerCount = useMemo(() => "—", []);

  function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();
    if (!message) return;
    setMessages((current) => [...current.slice(-19), { name: nickname.trim() || "Misafir", place: place.trim() || "Anadolu", message }]);
    setDraft("");
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10" style={{ background: "radial-gradient(ellipse at 18% 8%, rgba(225,29,72,.13), transparent 35%), radial-gradient(ellipse at 85% 48%, rgba(245,158,11,.08), transparent 32%)" }} />
      <header className="border-b border-white/10">
        <div className="shell flex h-20 items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 no-underline">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-rose-600 shadow-lg shadow-rose-950/40"><AudioLines size={25} /></div>
            <div><div className="text-lg font-black tracking-tight">ANADOLU <span className="text-rose-400">MEYDANI</span></div><div className="text-[10px] tracking-[.23em] text-slate-400">ORTAK SESİMİZ</div></div>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a className="hover:text-amber-300" href="#radyo">Canlı Radyo</a><a className="hover:text-amber-300" href="#program">Yayın Akışı</a><a className="hover:text-amber-300" href="#sohbet">Meydan Sohbeti</a>
          </nav>
          <button onClick={() => setMenuOpen(!menuOpen)} className="rounded-xl border border-white/10 p-2 md:hidden" aria-label="Menüyü aç"><Menu /></button>
          <div className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-2 text-xs text-emerald-300 sm:flex"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Yayın altyapısı hazırlanıyor</div>
        </div>
        {menuOpen && <div className="shell flex gap-5 pb-4 text-sm md:hidden"><a href="#radyo">Canlı Radyo</a><a href="#program">Yayın Akışı</a><a href="#sohbet">Sohbet</a></div>}
      </header>

      <section className="shell pb-10 pt-12 md:pb-16 md:pt-20">
        <div className="mb-10 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-4 py-2 text-xs font-semibold tracking-wide text-amber-300"><Radio size={14} /> TRAKYA'DAN ANADOLU'YA</div>
          <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">Bir ülkenin sesi,<br /><span className="bg-gradient-to-r from-rose-400 via-amber-300 to-rose-400 bg-clip-text text-transparent">bir meydanın kalbi.</span></h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">Türkülerimizi, hikâyelerimizi ve memleket hasretimizi aynı frekansta buluşturuyoruz.</p>
        </div>

        <div id="radyo" className="glass grid overflow-hidden rounded-[30px] lg:grid-cols-[1.1fr_.9fr]">
          <div className="relative flex min-h-[390px] flex-col items-center justify-center overflow-hidden p-8">
            <div className="absolute left-8 top-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-slate-400"><RadioTower size={15} className="text-rose-400" /> Şimdi meydanda</div>
            <div className="vinyl relative mt-7 h-56 w-56 rounded-full sm:h-64 sm:w-64">
              <div className="absolute inset-[12%] rounded-full border border-white/5" /><div className="absolute inset-[23%] rounded-full border border-white/5" />
              <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center"><Music2 className="mx-auto text-white" size={28} /><span className="mt-1 block text-[9px] font-black tracking-[.2em]">ANADOLU</span></div>
            </div>
            <div className="mt-7 text-center"><div className="text-xl font-bold">Meydanın İlk Frekansı</div><div className="mt-1 text-sm text-slate-400">Yayın bağlantısı kurulmayı bekliyor</div></div>
            <div className="mt-5 flex items-center gap-1.5"><div className="equalizer flex h-7 items-center gap-1">{Array.from({ length: 18 }, (_, i) => <span key={i} style={{ height: 8 + (i * 7 % 19) }} />)}</div></div>
          </div>
          <div className="flex flex-col justify-center border-t border-white/10 bg-slate-950/25 p-7 sm:p-10 lg:border-l lg:border-t-0">
            <div className="mb-6 flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-[.2em] text-slate-400">Canlı yayın</span><span className="rounded-full bg-amber-400/10 px-3 py-1 text-[11px] text-amber-300">Yakında</span></div>
            <h2 className="text-3xl font-black">Sesimiz hiç<br />kesilmesin.</h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">Bu alan gerçek radyo akışına bağlanacak. Yayın sunucusu ve lisanslı/izinli müzik kataloğu hazır olduğunda oynatıcı aktif edilecek.</p>
            <button disabled onClick={() => setPlaying(!playing)} className="mt-8 flex w-full cursor-not-allowed items-center justify-center gap-3 rounded-2xl bg-rose-600 px-6 py-4 font-bold text-white opacity-60 shadow-lg shadow-rose-950/40"><Play size={19} fill="currentColor" /> Yayın henüz aktif değil</button>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/[.04] p-4"><Headphones className="mb-2 text-amber-300" size={19} /><div className="text-xl font-bold">{listenerCount}</div><div className="text-xs text-slate-500">Dinleyici</div></div>
              <div className="rounded-2xl bg-white/[.04] p-4"><Clock3 className="mb-2 text-amber-300" size={19} /><div className="text-xl font-bold">7/24</div><div className="text-xs text-slate-500">Hedef yayın düzeni</div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="program" className="shell py-10 md:py-14">
        <div className="mb-7 flex items-end justify-between"><div><div className="text-xs font-bold uppercase tracking-[.2em] text-amber-300">Radyoda bugün</div><h2 className="mt-2 text-3xl font-black">Yayın akışı</h2></div><span className="text-xs text-slate-500">Örnek program planı</span></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {schedule.map((item) => <article key={item.time} className="glass rounded-2xl p-5 transition hover:-translate-y-1 hover:border-amber-400/30"><div className="text-2xl font-black text-amber-300">{item.time}</div><h3 className="mt-4 font-bold">{item.title}</h3><p className="mt-1 text-sm text-slate-500">{item.detail}</p></article>)}
        </div>
      </section>

      <section id="sohbet" className="shell py-10 md:py-14">
        <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
          <div className="flex flex-col justify-center"><div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.2em] text-rose-300"><MessageCircle size={15} /> Aynı meydandayız</div><h2 className="text-3xl font-black sm:text-4xl">Memleketin neresi olursa olsun,<br /><span className="text-amber-300">sohbetimiz ortak.</span></h2><p className="mt-5 max-w-md text-sm leading-7 text-slate-400">Sohbet alanı şu an arayüz demosudur. Gerçek zamanlı ve kalıcı mesajlaşma için Firebase bağlantısı ve moderasyon kuralları sonraki aşamada eklenecek.</p><div className="mt-6 flex items-center gap-2 text-xs text-slate-500"><ShieldCheck size={16} className="text-emerald-400" /> Güvenli sohbet ve moderasyon altyapısı planlandı</div></div>
          <div className="glass overflow-hidden rounded-3xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div className="flex items-center gap-2 font-bold"><MessageCircle size={18} className="text-rose-400" /> Meydan Sohbeti</div><span className="text-xs text-slate-500">{messages.length} demo mesaj</span></div>
            <div className="flex h-[280px] flex-col gap-4 overflow-y-auto p-5">{messages.map((item, i) => <div key={i} className="flex gap-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-rose-500 to-amber-500 text-xs font-black">{item.name.slice(0,1).toUpperCase()}</div><div><div className="flex flex-wrap items-center gap-2"><span className="text-sm font-bold">{item.name}</span><span className="flex items-center gap-1 text-[10px] text-amber-300"><MapPin size={10} />{item.place}</span></div><p className="mt-1 text-sm text-slate-300">{item.message}</p></div></div>)}</div>
            <form onSubmit={sendMessage} className="border-t border-white/10 bg-slate-950/30 p-4">
              <div className="mb-3 grid grid-cols-2 gap-2"><input value={nickname} onChange={(e) => setNickname(e.target.value)} maxLength={24} aria-label="Rumuz" className="min-w-0 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs outline-none focus:border-rose-400" placeholder="Rumuz" /><input value={place} onChange={(e) => setPlace(e.target.value)} maxLength={24} aria-label="Memleket" className="min-w-0 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs outline-none focus:border-rose-400" placeholder="Memleket" /></div>
              <div className="flex gap-2"><input value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={280} className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-rose-400" placeholder="Meydana bir selam bırak..." /><button type="submit" aria-label="Mesaj gönder" className="grid h-11 w-12 shrink-0 place-items-center rounded-xl bg-rose-600 transition hover:bg-rose-500"><Send size={17} /></button></div>
            </form>
          </div>
        </div>
      </section>

      <footer className="mt-10 border-t border-white/10">
        <div className="shell flex flex-col gap-4 py-8 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left"><div><div className="font-black tracking-wide">ANADOLU MEYDANI</div><div className="mt-1 text-xs text-slate-500">Trakya'dan Anadolu'ya Ortak Sesimiz.</div></div><div className="text-xs text-slate-600">Bağımsız bir topluluk ve internet radyosu projesi · 2026</div></div>
      </footer>
    </main>
  );
}