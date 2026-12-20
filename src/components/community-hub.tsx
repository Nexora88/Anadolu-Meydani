"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  User,
} from "firebase/auth";
import {
  limitToLast,
  onValue,
  orderByChild,
  push,
  query,
  ref,
  remove,
  set,
  update,
} from "firebase/database";
import { auth, database, firebaseConfigured } from "@/lib/firebase";
import { LogIn, LogOut, MessageCircle, Music2, Send, ShieldCheck, Trash2, UserPlus } from "lucide-react";

type ChatMessage = { id: string; uid: string; name: string; place: string; text: string; createdAt: number };
type SongRequest = { id: string; uid: string; name: string; place: string; song: string; artist: string; note: string; status: "pending" | "approved" | "rejected"; createdAt: number };

function formatTime(value: number) {
  return new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit" }).format(value);
}

export default function CommunityHub() {
  const [user, setUser] = useState<User | null>(null);
  const [admin, setAdmin] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("register");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState("");
  const [place, setPlace] = useState("");
  const [authError, setAuthError] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [song, setSong] = useState("");
  const [artist, setArtist] = useState("");
  const [note, setNote] = useState("");
  const [requests, setRequests] = useState<SongRequest[]>([]);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, async (current) => {
      setUser(current);
      if (!current) {
        setAdmin(false);
        return;
      }
      try {
        const token = await current.getIdTokenResult();
        setAdmin(token.claims.admin === true);
      } catch {
        setAdmin(false);
      }
    });
  }, []);

  useEffect(() => {
    if (!database || !user) {
      setNickname("");
      setPlace("");
      setMessages([]);
      return;
    }
    return onValue(ref(database, "profiles/" + user.uid), (snapshot) => {
      const profile = snapshot.val() as { nickname?: string; place?: string } | null;
      setNickname(profile?.nickname ?? user.displayName ?? "");
      setPlace(profile?.place ?? "");
    });
  }, [user]);

  useEffect(() => {
    if (!database || !user) {
      setMessages([]);
      return;
    }
    const messagesQuery = query(ref(database, "messages"), orderByChild("createdAt"), limitToLast(60));
    return onValue(messagesQuery, (snapshot) => {
      const rows: ChatMessage[] = [];
      snapshot.forEach((child) => {
        const value = child.val();
        rows.push({ id: child.key ?? "", ...value });
      });
      setMessages(rows.sort((a, b) => a.createdAt - b.createdAt));
    }, () => setNotice("Sohbet verileri alınamadı. Firebase Database kurallarını kontrol edin."));
  }, [user]);

  useEffect(() => {
    if (!database || !user || !admin) {
      setRequests([]);
      return;
    }
    return onValue(query(ref(database, "songRequests"), orderByChild("createdAt"), limitToLast(100)), (snapshot) => {
      const rows: SongRequest[] = [];
      snapshot.forEach((child) => rows.push({ id: child.key ?? "", ...child.val() }));
      setRequests(rows.sort((a, b) => b.createdAt - a.createdAt));
    }, () => setNotice("İstek kuyruğu okunamadı."));
  }, [user, admin]);

  const pendingCount = useMemo(() => requests.filter((item) => item.status === "pending").length, [requests]);

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!auth) return;
    setBusy(true);
    setAuthError("");
    try {
      if (mode === "register") {
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        const displayName = nickname.trim().slice(0, 24);
        await updateProfile(credential.user, { displayName: displayName || "Meydanlı" });
        if (database) {
          await set(ref(database, "profiles/" + credential.user.uid), {
            nickname: displayName || "Meydanlı",
            place: place.trim().slice(0, 32),
            updatedAt: Date.now(),
          });
        }
        setNotice("Hesabın oluşturuldu. Meydana hoş geldin!");
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
        setNotice("Tekrar hoş geldin!");
      }
    } catch (error) {
      const code = (error as { code?: string }).code;
      const messages: Record<string, string> = {
        "auth/email-already-in-use": "Bu e-posta zaten kayıtlı.",
        "auth/invalid-email": "Geçerli bir e-posta adresi yaz.",
        "auth/weak-password": "Şifre en az 6 karakter olmalı.",
        "auth/invalid-credential": "E-posta veya şifre hatalı.",
        "auth/too-many-requests": "Çok fazla deneme yapıldı. Biraz sonra tekrar dene.",
        "auth/operation-not-allowed": "Firebase Console'da E-posta/Şifre girişi etkinleştirilmeli.",
      };
      setAuthError(messages[code ?? ""] ?? "İşlem tamamlanamadı. Firebase yapılandırmasını kontrol et.");
    } finally {
      setBusy(false);
    }
  }

  async function saveProfile() {
    if (!database || !user) return;
    try {
      const safeNickname = (nickname.trim() || user.displayName || "Meydanlı").slice(0, 24);
      const safePlace = place.trim().slice(0, 32);
      await set(ref(database, "profiles/" + user.uid), { nickname: safeNickname, place: safePlace, updatedAt: Date.now() });
      await updateProfile(user, { displayName: safeNickname });
      setNotice("Profil bilgilerin kaydedildi.");
    } catch {
      setNotice("Profil kaydedilemedi. Bağlantını kontrol et.");
    }
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!database || !user || !draft.trim()) return;
    const text = draft.trim().slice(0, 280);
    try {
      const messageRef = push(ref(database, "messages"));
      await set(messageRef, {
        uid: user.uid,
        name: (nickname.trim() || user.displayName || "Meydanlı").slice(0, 24),
        place: (place.trim() || "Anadolu").slice(0, 32),
        text,
        createdAt: Date.now(),
      });
      setDraft("");
      setNotice("");
    } catch {
      setNotice("Mesaj gönderilemedi. Bağlantını veya sohbet kurallarını kontrol et.");
    }
  }

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!database || !user || !song.trim()) return;
    try {
      const requestRef = push(ref(database, "songRequests"));
      await set(requestRef, {
        uid: user.uid,
        name: (nickname.trim() || user.displayName || "Meydanlı").slice(0, 24),
        place: (place.trim() || "Anadolu").slice(0, 32),
        song: song.trim().slice(0, 100),
        artist: artist.trim().slice(0, 100),
        note: note.trim().slice(0, 180),
        status: "pending",
        createdAt: Date.now(),
      });
      setSong("");
      setArtist("");
      setNote("");
      setNotice("Şarkı isteğin yayın ekibine iletildi.");
    } catch {
      setNotice("Şarkı isteği gönderilemedi. Bağlantını kontrol et.");
    }
  }

  async function moderateRequest(id: string, status: "approved" | "rejected") {
    if (!database || !admin) return;
    try {
      await update(ref(database, `songRequests/${id}`), { status });
    } catch {
      setNotice("Moderasyon işlemi reddedildi. Admin yetkini kontrol et.");
    }
  }

  async function deleteMessage(id: string) {
    if (!database || !admin) return;
    try {
      await remove(ref(database, `messages/${id}`));
    } catch {
      setNotice("Mesaj silinemedi. Admin yetkini kontrol et.");
    }
  }

  if (!firebaseConfigured || !auth || !database) {
    return (
      <section className="glass rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-amber-300"><ShieldCheck size={19} /> Firebase bağlantısı bekleniyor</div>
        <h2 className="mt-3 text-2xl font-black">Meydanı birlikte açalım.</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">Hesaplar ve kalıcı sohbet hazırlandı. Bağlantıyı etkinleştirmek için Firebase Web uygulama ayarlarını dağıtım ortamındaki NEXT_PUBLIC_FIREBASE_* değişkenlerine ekleyin.</p>
        <p className="mt-3 text-xs text-slate-500">Şu an sohbet ve hesap oluşturma kapalı; demo mesaj gösterilmiyor.</p>
      </section>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr]">
      <section className="glass rounded-3xl p-6 sm:p-7">
        {!user ? (
          <>
            <div className="flex items-center gap-2 text-rose-300"><UserPlus size={18} /> Meydana katıl</div>
            <h2 className="mt-3 text-2xl font-black">{mode === "register" ? "Hesabını oluştur" : "Tekrar hoş geldin"}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">Sohbete katılmak ve şarkı isteği göndermek için e-posta adresinle giriş yap.</p>
            <form onSubmit={handleAuth} className="mt-5 space-y-3">
              {mode === "register" && <><input required value={nickname} onChange={(e) => setNickname(e.target.value)} maxLength={24} placeholder="Rumuz" aria-label="Rumuz" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-rose-400" /><input value={place} onChange={(e) => setPlace(e.target.value)} maxLength={32} placeholder="Memleket (isteğe bağlı)" aria-label="Memleket" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-rose-400" /></>}
              <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-posta" aria-label="E-posta" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-rose-400" />
              <input required type="password" minLength={6} autoComplete={mode === "register" ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Şifre (en az 6 karakter)" aria-label="Şifre" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-rose-400" />
              {authError && <p role="alert" className="text-sm text-rose-300">{authError}</p>}
              <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-3 font-bold transition hover:bg-rose-500 disabled:opacity-50">{mode === "register" ? <UserPlus size={17} /> : <LogIn size={17} />}{busy ? "İşleniyor…" : mode === "register" ? "Ücretsiz hesap oluştur" : "Giriş yap"}</button>
            </form>
            <button onClick={() => { setMode(mode === "register" ? "login" : "register"); setAuthError(""); }} className="mt-4 text-sm text-amber-300 hover:text-amber-200">{mode === "register" ? "Zaten hesabın var mı? Giriş yap" : "Hesabın yok mu? Kayıt ol"}</button>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between gap-3"><div className="flex items-center gap-2 text-emerald-300"><ShieldCheck size={18} /> Oturum açık</div><button onClick={() => signOut(auth!)} className="flex items-center gap-2 text-xs text-slate-400 hover:text-white"><LogOut size={15} /> Çıkış</button></div>
            <h2 className="mt-3 text-2xl font-black">Merhaba, {user.displayName || "Meydanlı"}!</h2>
            <p className="mt-2 break-all text-xs text-slate-500">{user.email}</p>
            <label className="mt-5 block text-xs text-slate-400">Sohbette görünecek rumuz</label>
            <input value={nickname} onChange={(e) => setNickname(e.target.value)} maxLength={24} placeholder={user.displayName || "Rumuz"} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-rose-400" />
            <label className="mt-4 block text-xs text-slate-400">Memleket etiketi</label>
            <input value={place} onChange={(e) => setPlace(e.target.value)} maxLength={32} placeholder="Örn. Keşan" className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-rose-400" />
            <button onClick={saveProfile} className="mt-3 w-full rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-amber-400/40 hover:text-amber-200">Profil bilgilerini kaydet</button>
            {admin && <div className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 text-sm text-amber-200"><ShieldCheck className="mr-2 inline" size={16} /> Admin moderasyon yetkisi aktif · {pendingCount} bekleyen istek</div>}
          </>
        )}
        {notice && <p aria-live="polite" className="mt-4 text-xs text-amber-300">{notice}</p>}
      </section>

      <section className="glass overflow-hidden rounded-3xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4"><div className="flex items-center gap-2 font-bold"><MessageCircle size={18} className="text-rose-400" /> Kalıcı Meydan Sohbeti</div><span className="text-xs text-slate-500">{user ? "Gerçek zamanlı" : "Giriş gerekli"}</span></div>
        <div className="flex h-[320px] flex-col gap-4 overflow-y-auto p-5">
          {!user && <p className="m-auto max-w-xs text-center text-sm text-slate-500">Mesajları görmek ve sohbete katılmak için giriş yap.</p>}
          {user && messages.length === 0 && <p className="m-auto text-sm text-slate-500">Meydan şimdilik sakin. İlk selamı sen bırak!</p>}
          {messages.map((item) => <article key={item.id} className="flex gap-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-rose-500 to-amber-500 text-xs font-black">{item.name.slice(0, 1).toUpperCase()}</div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><span className="text-sm font-bold">{item.name}</span><span className="text-[10px] text-amber-300">{item.place}</span><time className="text-[10px] text-slate-600">{formatTime(item.createdAt)}</time></div><p className="mt-1 break-words text-sm text-slate-300">{item.text}</p></div>{admin && <button onClick={() => deleteMessage(item.id)} aria-label="Mesajı sil" title="Mesajı sil" className="h-8 rounded-lg p-2 text-slate-500 hover:bg-rose-500/10 hover:text-rose-300"><Trash2 size={14} /></button>}</article>)}
        </div>
        <form onSubmit={sendMessage} className="border-t border-white/10 bg-slate-950/30 p-4"><div className="flex gap-2"><input disabled={!user} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={280} placeholder={user ? "Meydana bir selam bırak…" : "Önce giriş yapmalısın"} className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-rose-400 disabled:opacity-50" /><button disabled={!user || !draft.trim()} type="submit" aria-label="Mesaj gönder" className="grid h-11 w-12 shrink-0 place-items-center rounded-xl bg-rose-600 transition hover:bg-rose-500 disabled:opacity-40"><Send size={17} /></button></div></form>
      </section>

      <section className="glass rounded-3xl p-6 sm:p-7">
        <div className="flex items-center gap-2 text-amber-300"><Music2 size={18} /> Şarkı isteği</div>
        <h3 className="mt-2 text-xl font-black">Sıradaki türkü senin seçimin olsun.</h3>
        <form onSubmit={submitRequest} className="mt-4 grid gap-3 sm:grid-cols-2">
          <input required disabled={!user} value={song} onChange={(e) => setSong(e.target.value)} maxLength={100} placeholder="Eser / türkü adı" className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-amber-400 disabled:opacity-50" />
          <input disabled={!user} value={artist} onChange={(e) => setArtist(e.target.value)} maxLength={100} placeholder="Sanatçı (isteğe bağlı)" className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-amber-400 disabled:opacity-50" />
          <input disabled={!user} value={note} onChange={(e) => setNote(e.target.value)} maxLength={180} placeholder="Kısa not (isteğe bağlı)" className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-amber-400 disabled:opacity-50 sm:col-span-2" />
          <button disabled={!user || !song.trim()} className="rounded-xl bg-amber-500 px-4 py-3 font-bold text-slate-950 transition hover:bg-amber-400 disabled:opacity-40 sm:col-span-2">Şarkı isteğini gönder</button>
        </form>
        {!user && <p className="mt-3 text-xs text-slate-500">İstek göndermek için önce giriş yap.</p>}
      </section>

      {admin && <section className="glass rounded-3xl p-6 sm:p-7 lg:col-span-2">
        <div className="flex items-center justify-between gap-3"><div><div className="flex items-center gap-2 text-amber-300"><ShieldCheck size={18} /> Admin paneli</div><h3 className="mt-2 text-xl font-black">Şarkı isteği moderasyonu</h3></div><span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs text-amber-200">{pendingCount} bekliyor</span></div>
        <div className="mt-5 space-y-3">
          {requests.length === 0 && <p className="text-sm text-slate-500">Henüz şarkı isteği yok.</p>}
          {requests.map((item) => <article key={item.id} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[.03] p-4 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><div className="font-bold">{item.song}{item.artist ? ` · ${item.artist}` : ""}</div><div className="mt-1 text-xs text-slate-500">{item.name} · {item.place} · {formatTime(item.createdAt)}</div>{item.note && <p className="mt-2 text-sm text-slate-400">{item.note}</p>}</div><div className="flex shrink-0 items-center gap-2"><span className="text-xs text-slate-400">{item.status === "pending" ? "Bekliyor" : item.status === "approved" ? "Onaylandı" : "Reddedildi"}</span>{item.status === "pending" && <><button onClick={() => moderateRequest(item.id, "approved")} className="rounded-lg bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25">Onayla</button><button onClick={() => moderateRequest(item.id, "rejected")} className="rounded-lg bg-rose-500/15 px-3 py-2 text-xs font-bold text-rose-300 hover:bg-rose-500/25">Reddet</button></>}</div></article>)}
        </div>
      </section>}
    </div>
  );
}
