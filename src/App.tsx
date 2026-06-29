import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowRight, ArrowLeft, Send, Gift, Sparkles, Image as ImageIcon, Music, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp, Timestamp } from 'firebase/firestore';
import { db } from './firebase';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import ReactPlayer from 'react-player';

// --- Types ---
interface Wish {
  id: string;
  authorName: string;
  message: string;
  createdAt: Timestamp | null;
}

// --- Components ---

const SakuraBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" style={{ perspective: '1000px' }}>
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1522383225653-ed111181a951?q=80&w=2076&auto=format&fit=crop")',
          filter: 'brightness(0.85) contrast(1.1)'
        }}
      />
      
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-100/40 via-white/20 to-rose-50/60 mix-blend-overlay" />
      <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px]" />

      {/* Ambient glowing orbs for depth */}
      <motion.div 
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-br from-rose-300/40 to-pink-200/40 blur-[100px] mix-blend-screen"
      />
      
      {/* 3D Falling Sakura Petals */}
      {[...Array(30)].map((_, i) => {
        const size = Math.random() * 10 + 10;
        return (
          <motion.div
            key={`petal-${i}`}
            className="absolute rounded-tl-full rounded-br-full rounded-tr-sm rounded-bl-sm bg-gradient-to-br from-pink-200 to-rose-300 opacity-80"
            style={{
              width: size,
              height: size * 1.2,
              boxShadow: '0px 2px 5px rgba(225, 29, 72, 0.2)',
              transformStyle: 'preserve-3d',
            }}
            initial={{
              y: '-10vh',
              x: `${Math.random() * 100}vw`,
              scale: Math.random() * 0.5 + 0.5,
              rotateZ: Math.random() * 360,
              rotateX: Math.random() * 360,
              rotateY: Math.random() * 360,
            }}
            animate={{
              y: '110vh',
              x: `${Math.random() * 100 + (Math.random() > 0.5 ? 20 : -20)}vw`,
              rotateZ: Math.random() * 360 + 180,
              rotateX: Math.random() * 360 + 180,
              rotateY: Math.random() * 360 + 180,
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * 15,
            }}
          />
        );
      })}

      {/* 3D Floating Hearts (Fewer, just for touch of love) */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`heart-${i}`}
          className="absolute text-rose-400/60"
          style={{ transformStyle: 'preserve-3d' }}
          initial={{
            y: '110vh',
            x: `${Math.random() * 100}vw`,
            scale: Math.random() * 0.5 + 0.5,
            rotateZ: Math.random() * 360,
            rotateX: Math.random() * 360,
            rotateY: Math.random() * 360,
          }}
          animate={{
            y: '-10vh',
            x: `${Math.random() * 100}vw`,
            rotateZ: Math.random() * 360 + 180,
            rotateX: Math.random() * 360 + 180,
            rotateY: Math.random() * 360 + 180,
          }}
          transition={{
            duration: Math.random() * 15 + 20,
            repeat: Infinity,
            ease: 'linear',
            delay: Math.random() * 10,
          }}
        >
          <Heart fill="currentColor" size={Math.random() * 20 + 15} className="drop-shadow-lg" />
        </motion.div>
      ))}
    </div>
  );
};

const CupidAnimation = ({ isHovering }: { isHovering: boolean }) => {
  return (
    <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-40 h-40 pointer-events-none flex items-center justify-center" style={{ perspective: 1000 }}>
      <AnimatePresence>
        {isHovering && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotateX: 45 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: -20 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="relative flex items-center justify-center w-full h-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* 3D Rotating Heart */}
            <motion.div
              animate={{ rotateY: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="relative z-10"
            >
              <Heart className="text-rose-500 w-24 h-24 fill-rose-500 drop-shadow-2xl" />
            </motion.div>
            
            {/* Arrow Shooting Through */}
            <motion.div
              initial={{ x: -100, y: 50, rotate: -25, opacity: 0 }}
              animate={{ x: 100, y: -50, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1, delay: 0.2, ease: "easeInOut" }}
              className="absolute z-20 flex items-center"
            >
              {/* Arrow Tail */}
              <div className="flex -mr-1">
                <div className="w-3 h-3 border-l-2 border-t-2 border-rose-300 rotate-45" />
                <div className="w-3 h-3 border-l-2 border-t-2 border-rose-300 rotate-45 -ml-1.5" />
              </div>
              {/* Arrow Shaft */}
              <div className="w-32 h-1 bg-gradient-to-r from-rose-300 to-rose-600 rounded-full" />
              {/* Arrow Head */}
              <div className="w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-rose-600" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CoverSlide = ({ onNext }: { onNext: () => void }) => {
  const [isHovering, setIsHovering] = useState(false);

  const handleStart = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#f43f5e', '#fb7185', '#fda4af', '#fff1f2']
    });
    onNext();
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center h-full w-full px-6 text-center z-10 relative"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mb-6"
      >
        <Sparkles className="text-rose-400 w-12 h-12 mx-auto mb-4 animate-pulse" />
        <h2 className="text-rose-500 font-medium tracking-widest uppercase text-sm mb-2">18 Maret 2026</h2>
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-rose-900 mb-4 leading-tight">
          Selamat Ulang Tahun ke-50, <br />
          <span className="text-rose-600 italic">Ibu Tercinta</span>
        </h1>
        <p className="text-rose-700/80 max-w-md mx-auto text-lg font-light">
          Sebuah persembahan kecil penuh cinta untuk wanita terhebat dalam hidupku.
        </p>
      </motion.div>

      <div className="relative mt-8">
        <CupidAnimation isHovering={isHovering} />
        <motion.button
          onClick={handleStart}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative inline-flex items-center justify-center px-8 py-4 font-medium text-white bg-rose-500 rounded-full overflow-hidden shadow-lg shadow-rose-500/30 transition-all hover:bg-rose-600"
        >
          <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-black"></span>
          <span className="relative flex items-center gap-2">
            Buka Hadiah <Gift size={18} className="group-hover:rotate-12 transition-transform" />
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
};

const MessageSlide = () => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center h-full w-full px-6 text-center z-10 relative"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.8 }}
    >
      <div className="glass-panel p-8 md:p-12 rounded-3xl max-w-2xl mx-auto relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-300 via-rose-500 to-rose-300"></div>
        <Heart className="text-rose-400 w-8 h-8 mx-auto mb-6 opacity-50" fill="currentColor" />
        
        <h2 className="font-serif text-3xl md:text-4xl text-rose-800 mb-6 font-medium">
          Teruntuk Ibu...
        </h2>
        
        <div className="space-y-4 text-rose-900/80 text-lg md:text-xl font-light leading-relaxed">
          <p>
            Ibu, selamat ulang tahun. Aku mungkin bukan anak laki-laki yang pandai bermanis kata, 
            atau sering mengucapkan <span className="italic">"aku sayang Ibu"</span> secara langsung.
          </p>
          <p>
            Tapi ketahuilah Bu, di setiap hal yang aku usahakan hari ini, 
            selalu ada harapan untuk bisa melihat Ibu tersenyum bangga.
          </p>
          <p>
            Terima kasih sudah menjadi tempat paling aman untukku pulang, 
            dan untuk semua sabar yang tak pernah ada habisnya.
          </p>
          <p className="font-medium text-rose-700 pt-4">
            Semoga Ibu selalu sehat, bahagia, dan panjang umur. Doaku selalu menyertai Ibu.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const StickmanScene = ({ scene }: { scene: number }) => {
  const baseProps = {
    viewBox: "0 0 100 100",
    className: "w-full h-full stroke-rose-700 fill-none",
    strokeWidth: "2.5",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const ground = <line x1="15" y1="95" x2="85" y2="95" className="stroke-rose-200" strokeWidth="4" />;

  switch (scene) {
    case 1:
      return (
        <svg {...baseProps}>
          {ground}
          <motion.g animate={{ rotate: [-3, 3, -3] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} style={{ originX: "50px", originY: "95px" }}>
            {/* Mother */}
            <circle cx="50" cy="35" r="8" />
            <circle cx="50" cy="25" r="3" className="fill-rose-700" />
            <line x1="50" y1="43" x2="50" y2="75" />
            <line x1="50" y1="75" x2="42" y2="95" />
            <line x1="50" y1="75" x2="58" y2="95" />
            {/* Arms holding baby */}
            <path d="M 50 50 C 35 55, 35 65, 50 65" />
            <path d="M 50 50 C 65 55, 65 65, 50 65" />
            {/* Baby */}
            <circle cx="45" cy="58" r="4" />
            <line x1="45" y1="62" x2="55" y2="62" />
          </motion.g>
          {/* Floating heart */}
          <motion.path d="M 65 30 A 2 2 0 0 0 61 30 A 2 2 0 0 0 65 34 A 2 2 0 0 0 69 30 A 2 2 0 0 0 65 30" className="fill-rose-400 stroke-none" animate={{ y: [0, -10], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2 }} />
        </svg>
      );
    case 2:
      return (
        <svg {...baseProps}>
          {ground}
          <g>
            <circle cx="35" cy="35" r="8" />
            <circle cx="35" cy="25" r="3" className="fill-rose-700" />
            <line x1="35" y1="43" x2="35" y2="75" />
            <line x1="35" y1="75" x2="25" y2="95" />
            <line x1="35" y1="75" x2="45" y2="95" />
            <line x1="35" y1="50" x2="20" y2="65" />
            <line x1="35" y1="50" x2="55" y2="65" />
          </g>
          <motion.g animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
            <circle cx="65" cy="55" r="6" />
            <line x1="65" y1="61" x2="65" y2="80" />
            <line x1="65" y1="80" x2="58" y2="95" />
            <line x1="65" y1="80" x2="72" y2="95" />
            <line x1="65" y1="65" x2="55" y2="65" />
            <motion.line x1="65" y1="65" x2="75" y2="55" animate={{ rotate: [0, 30, 0] }} transition={{ repeat: Infinity, duration: 1 }} style={{ originX: "65px", originY: "65px" }} />
          </motion.g>
        </svg>
      );
    case 3:
      return (
        <svg {...baseProps}>
          {ground}
          <g>
            <circle cx="35" cy="35" r="8" />
            <circle cx="35" cy="25" r="3" className="fill-rose-700" />
            <line x1="35" y1="43" x2="35" y2="75" />
            <line x1="35" y1="75" x2="25" y2="95" />
            <line x1="35" y1="75" x2="45" y2="95" />
            <line x1="35" y1="50" x2="20" y2="65" />
            <motion.path d="M 35 50 Q 50 40 60 45" animate={{ d: ["M 35 50 Q 50 40 60 45", "M 35 50 Q 50 30 60 45", "M 35 50 Q 50 40 60 45"] }} transition={{ repeat: Infinity, duration: 2 }} />
          </g>
          <g>
            <circle cx="65" cy="45" r="7" />
            <line x1="65" y1="52" x2="65" y2="78" />
            <line x1="65" y1="78" x2="55" y2="95" />
            <line x1="65" y1="78" x2="75" y2="95" />
            <line x1="65" y1="58" x2="55" y2="70" />
            <line x1="65" y1="58" x2="75" y2="70" />
          </g>
        </svg>
      );
    case 4:
      return (
        <svg {...baseProps}>
          {ground}
          <motion.g animate={{ scale: [1, 1.02, 1] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} style={{ originX: "50px", originY: "95px" }}>
            <circle cx="42" cy="35" r="8" />
            <circle cx="38" cy="27" r="3" className="fill-rose-700" />
            <line x1="42" y1="43" x2="42" y2="75" />
            <line x1="42" y1="75" x2="35" y2="95" />
            <line x1="42" y1="75" x2="48" y2="95" />
            
            <circle cx="58" cy="33" r="8" />
            <line x1="58" y1="41" x2="58" y2="75" />
            <line x1="58" y1="75" x2="52" y2="95" />
            <line x1="58" y1="75" x2="65" y2="95" />

            <path d="M 42 50 C 50 45, 60 50, 65 60" />
            <path d="M 58 48 C 50 50, 40 50, 35 60" />
          </motion.g>
          <motion.path d="M 50 20 A 3 3 0 0 0 44 20 A 3 3 0 0 0 50 26 A 3 3 0 0 0 56 20 A 3 3 0 0 0 50 20" className="fill-rose-500 stroke-none" animate={{ y: [0, -15], opacity: [0, 1, 0], scale: [0.8, 1.2, 0.8] }} transition={{ repeat: Infinity, duration: 2.5 }} />
        </svg>
      );
    default:
      return null;
  }
};

const GallerySlide = () => {
  const timeline = [
    {
      scene: 1,
      title: "Langkah Pertama",
      desc: "Mendekap erat sejak hari pertama"
    },
    {
      scene: 2,
      title: "Masa Kecil",
      desc: "Menuntun setiap langkah kecilku"
    },
    {
      scene: 3,
      title: "Tumbuh Bersama",
      desc: "Menjadi tempat bersandar dan belajar"
    },
    {
      scene: 4,
      title: "Hingga Dewasa",
      desc: "Cinta yang tak pernah pudar oleh waktu"
    }
  ];

  return (
    <motion.div
      className="flex flex-col items-center justify-center h-full w-full px-6 z-10 relative"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.8 }}
    >
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-serif text-3xl md:text-5xl text-rose-800 mb-3">Perjalanan Cinta Ibu</h2>
          <p className="text-rose-600/80 font-light md:text-lg">Dari buaian hingga aku dewasa, kasihmu tak pernah putus</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {timeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.3 + 0.4, duration: 0.8, type: "spring" }}
              className="relative rounded-2xl overflow-hidden shadow-xl shadow-rose-900/5 bg-white/80 backdrop-blur-sm border border-rose-100 group h-72 md:h-96 flex flex-col"
            >
              <div className="flex-1 p-6 flex items-center justify-center">
                <StickmanScene scene={item.scene} />
              </div>
              <div className="p-6 pt-0 text-center z-20">
                <h3 className="text-rose-800 font-serif text-xl mb-2">{item.title}</h3>
                <p className="text-rose-600/70 text-sm font-light leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const WishesSlide = () => {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(collection(db, 'wishes'), orderBy('createdAt', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newWishes = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      })) as Wish[];
      setWishes(newWishes);
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }, (err) => {
      console.error("Error fetching wishes:", err);
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Nama dan pesan tidak boleh kosong.');
      return;
    }
    if (name.length > 50) {
      setError('Nama maksimal 50 karakter.');
      return;
    }
    if (message.length > 1000) {
      setError('Pesan maksimal 1000 karakter.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      await addDoc(collection(db, 'wishes'), {
        authorName: name.trim(),
        message: message.trim(),
        createdAt: serverTimestamp()
      });
      setName('');
      setMessage('');
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#f43f5e', '#fb7185']
      });
    } catch (err) {
      console.error("Error adding wish:", err);
      setError('Terjadi kesalahan saat mengirim pesan. Coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center h-full w-full px-4 md:px-6 z-10 relative py-12"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.8 }}
    >
      <div className="w-full max-w-5xl mx-auto grid md:grid-cols-2 gap-8 h-[80vh]">
        
        {/* Left: Form */}
        <div className="glass-panel p-6 md:p-8 rounded-3xl flex flex-col justify-center h-full">
          <h2 className="font-serif text-3xl text-rose-800 mb-2">Tinggalkan Pesan</h2>
          <p className="text-rose-600/80 mb-8 font-light text-sm">
            Tuliskan doa dan harapan terbaikmu untuk Ibu di hari spesialnya.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-rose-800 mb-1">Nama</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition-all text-rose-900 placeholder-rose-300"
                placeholder="Nama Anda"
                maxLength={50}
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-rose-800 mb-1">Pesan & Doa</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white/50 border border-rose-200 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white transition-all text-rose-900 placeholder-rose-300 resize-none"
                placeholder="Tulis pesan penuh cinta di sini..."
                maxLength={1000}
                disabled={isSubmitting}
              />
            </div>
            
            {error && <p className="text-rose-600 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-medium transition-colors shadow-md shadow-rose-500/20 disabled:opacity-70"
            >
              {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'} <Send size={16} />
            </button>
          </form>
        </div>

        {/* Right: Messages List */}
        <div className="glass-panel p-6 md:p-8 rounded-3xl flex flex-col h-full overflow-hidden">
          <h3 className="font-serif text-2xl text-rose-800 mb-6 flex items-center gap-2">
            <Heart className="text-rose-500" fill="currentColor" size={20} /> Papan Harapan
          </h3>
          
          <div className="flex-1 overflow-y-auto hide-scrollbar space-y-4 pr-2 pb-4">
            {wishes.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-rose-400/60 italic">
                <p>Belum ada pesan.</p>
                <p>Jadilah yang pertama mengirimkan doa!</p>
              </div>
            ) : (
              wishes.map((wish) => (
                <motion.div
                  key={wish.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/60 p-5 rounded-2xl border border-rose-100 shadow-sm relative"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-rose-400 rounded-l-2xl"></div>
                  <p className="text-rose-900 mb-3 whitespace-pre-wrap leading-relaxed">{wish.message}</p>
                  <div className="flex justify-between items-center text-xs text-rose-500/80">
                    <span className="font-medium text-rose-700">{wish.authorName}</span>
                    <span>
                      {wish.createdAt ? format(wish.createdAt.toDate(), 'dd MMM yyyy, HH:mm', { locale: id }) : 'Baru saja'}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 4;

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) setCurrentSlide(prev => prev + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(prev => prev - 1);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-rose-50 selection:bg-rose-200 selection:text-rose-900">
      <SakuraBackground />

      {/* Floating Spotify Player */}
      <AnimatePresence>
        {currentSlide > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute top-6 right-6 z-50 w-72 md:w-80 shadow-2xl rounded-xl overflow-hidden"
          >
            <iframe 
              style={{ borderRadius: '12px' }} 
              src="https://open.spotify.com/embed/album/15yvc643iYfQtb6zh9NEJo?utm_source=generator&theme=0" 
              width="100%" 
              height="80" 
              frameBorder="0" 
              allowFullScreen={false} 
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
              loading="lazy"
            ></iframe>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          {currentSlide === 0 && (
            <CoverSlide 
              key="slide0" 
              onNext={nextSlide} 
            />
          )}
          {currentSlide === 1 && <MessageSlide key="slide1" />}
          {currentSlide === 2 && <GallerySlide key="slide2" />}
          {currentSlide === 3 && <WishesSlide key="slide3" />}
        </AnimatePresence>
      </div>

      {/* Navigation Controls (Hidden on Cover Slide) */}
      <AnimatePresence>
        {currentSlide > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-8 left-0 right-0 flex justify-center items-center gap-6 z-50"
          >
            <button
              onClick={prevSlide}
              disabled={currentSlide === 1}
              className="p-3 rounded-full bg-white/50 backdrop-blur-md text-rose-600 hover:bg-white/80 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm border border-rose-100"
            >
              <ArrowLeft size={20} />
            </button>
            
            <div className="flex gap-2">
              {[1, 2, 3].map((slideIndex) => (
                <button
                  key={slideIndex}
                  onClick={() => setCurrentSlide(slideIndex)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    currentSlide === slideIndex ? 'bg-rose-500 w-6' : 'bg-rose-300 hover:bg-rose-400'
                  }`}
                  aria-label={`Go to slide ${slideIndex}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              disabled={currentSlide === totalSlides - 1}
              className="p-3 rounded-full bg-white/50 backdrop-blur-md text-rose-600 hover:bg-white/80 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-sm border border-rose-100"
            >
              <ArrowRight size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
