import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import heroImg from "./assets/hero.png";
import avatarImg from "./assets/avatar.png";
import badgeImg from "./assets/badge.png";
import  API  from "./api";

export default function App() {

  // --------------------------
  // PAGE
  // --------------------------
  const [page, setPage] = useState("quiz");
  const [isLogin, setIsLogin] = useState(false);
  const [showRegister, setShowRegister] =
useState(false);

const [newUsername, setNewUsername] =
useState("");

const [newPassword, setNewPassword] =
useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [scores, setScores] = useState([]);
 
 
  const [filterLevel, setFilterLevel] =
  useState("Semua");
  // --------------------------
  // PLAYER DATA
  // --------------------------
  const [name, setName] = useState("");
  const [score, setScore] = useState(0);
  

  // --------------------------
  // QUIZ STATUS
  // --------------------------
  const [finished, setFinished] = useState(false);
  const [notification, setNotification] = useState("");
  const [showMaterial, setShowMaterial] = useState(true);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [oldLevel, setOldLevel] = useState(1);
  const [levelPassed, setLevelPassed] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);

// level yang sudah terbuka
const [unlockedLevels, setUnlockedLevels] =
useState([0]); // Level 1 terbuka
  // --------------------------
  // LEVEL QUESTIONS
  // --------------------------
  const levels = [

  // =========================
  // LEVEL 1
  // =========================
  {
    name: "Mudah",
    rewardScore: 10,
   

    material: {
      title: "Pengenalan Sejarah Indonesia",
      content: `
• Presiden pertama Indonesia adalah Ir. Soekarno.
• Indonesia merdeka pada tanggal 17 Agustus 1945.
• Bendera Indonesia berwarna merah putih.
• R.A Kartini adalah pahlawan wanita Indonesia.
• Lagu Indonesia Raya diciptakan WR Supratman.
      `
    },

    questions: [
      {
        question: "Siapa presiden pertama Indonesia?",
        options: ["Habibie", "Soeharto", "Soekarno"],
        answer: "Soekarno"
      },

      {
        question: "Hari kemerdekaan Indonesia diperingati tanggal?",
        options: ["1 Juni", "10 November", "17 Agustus"],
        answer: "17 Agustus"
      },

      {
        question: "Warna bendera Indonesia adalah?",
        options: ["Merah Putih", "Merah Biru", "Putih Hijau"],
        answer: "Merah Putih"
      },

      {
        question: "Pahlawan wanita dari Jepara adalah?",
        options: ["Martha Christina", "Cut Nyak Dien", "Kartini"],
        answer: "Kartini"
      },

      {
        question: "Lagu Indonesia Raya diciptakan oleh?",
        options: ["Ismail Marzuki", "WR Supratman", "Hatta"],
        answer: "WR Supratman"
      },

      {
        question: "Monumen Nasional berada di kota?",
        options: ["Jakarta", "Bandung", "Surabaya"],
        answer: "Jakarta"
      },

      {
        question: "Siapa yang membacakan teks proklamasi?",
        options: ["Soekarno", "Jenderal Sudirman", "Ki Hajar Dewantara"],
        answer: "Soekarno"
      },

      {
        question: "Pahlawan dikenal dengan semboyan Habis Gelap Terbitlah Terang?",
        options: ["Diponegoro", "Kartini", "Patimura"],
        answer: "Kartini"
      },

      {
        question: "Indonesia dijajah Belanda selama?",
        options: ["50 tahun", "100 tahun", "350 tahun"],
        answer: "350 tahun"
      },

      {
        question: "Hari Pahlawan diperingati tanggal?",
        options: ["17 Agustus", "10 November", "21 April"],
        answer: "10 November"
      }
    ]
  },

  // =========================
  // LEVEL 2
  // =========================
  {
    name: "Sedang",
    rewardScore: 20,
    

    material: {
      title: "Tokoh dan Peristiwa Penting",
      content: `
• Ki Hajar Dewantara dikenal sebagai Bapak Pendidikan.
• Sumpah Pemuda terjadi tahun 1928.
• Moh Hatta mendampingi Soekarno saat proklamasi.
• Patimura berasal dari Maluku.
• Jenderal Sudirman adalah Panglima Besar Indonesia.
      `
    },

    questions: [
      {
        question: "Siapa bapak pendidikan Indonesia?",
        options: ["Moh Hatta", "Soekarno", "Ki Hajar Dewantara"],
        answer: "Ki Hajar Dewantara"
      },

      {
        question: "Peristiwa Rengasdengklok terjadi sebelum?",
        options: ["Sumpah Pemuda", "Proklamasi", "Perang Diponegoro"],
        answer: "Proklamasi"
      },

      {
        question: "Tokoh yang mendampingi Soekarno saat proklamasi?",
        options: ["Soeharto", "Moh Hatta", "Jokowi"],
        answer: "Moh Hatta"
      },

      {
        question: "Sumpah Pemuda terjadi tahun?",
        options: ["1928", "1945", "1908"],
        answer: "1928"
      },

      {
        question: "Siapa pahlawan dari Maluku?",
        options: ["Diponegoro", "Patimura", "Sudirman"],
        answer: "Patimura"
      },

      {
        question: "Organisasi Budi Utomo berdiri tahun?",
        options: ["1928", "1945", "1908"],
        answer: "1908"
      },

      {
        question: "Jenderal Sudirman terkenal sebagai?",
        options: ["Panglima Besar", "Presiden", "Guru"],
        answer: "Panglima Besar"
      },

      {
        question: "Siapa pencipta lagu Hari Merdeka?",
        options: ["Ismail Marzuki", "WR Supratman", "Husein Mutahar"],
        answer: "Husein Mutahar"
      },

      {
        question: "Perang Diponegoro terjadi di pulau?",
        options: ["Jawa", "Sumatera", "Kalimantan"],
        answer: "Jawa"
      },

      {
        question: "Tokoh yang dikenal sebagai Bapak Koperasi Indonesia?",
        options: ["Soekarno", "Moh Hatta", "Kartini"],
        answer: "Moh Hatta"
      }
    ]
  },

  // =========================
  // LEVEL 3
  // =========================
  {
    name: "Sulit",
    rewardScore: 30,
   

    material: {
      title: "Perjuangan dan Kemerdekaan",
      content: `
• VOC adalah perusahaan dagang Belanda.
• Jepang menjajah Indonesia tahun 1942.
• Sayuti Melik mengetik teks proklamasi.
• Cut Nyak Dien adalah pahlawan wanita dari Aceh.
• Pancasila lahir tanggal 1 Juni.
      `
    },

    questions: [
      {
        question: "VOC adalah singkatan dari?",
        options: [
          "Voice Of Culture",
          "Virtual Office Company",
          "Vereenigde Oostindische Compagnie"
        ],
        answer: "Vereenigde Oostindische Compagnie"
      },

      {
        question: "Perang Aceh melawan bangsa?",
        options: ["Portugis", "Jepang", "Belanda"],
        answer: "Belanda"
      },

      {
        question: "Siapa pahlawan wanita dari Aceh?",
        options: ["Cut Nyak Dien", "Kartini", "Dewi Sartika"],
        answer: "Cut Nyak Dien"
      },

      {
        question: "Isi Sumpah Pemuda ada berapa?",
        options: ["3", "5", "2"],
        answer: "3"
      },

      {
        question: "Jepang menjajah Indonesia tahun?",
        options: ["1928", "1908", "1942"],
        answer: "1942"
      },

      {
        question: "Tokoh yang mengetik teks proklamasi?",
        options: ["Moh Hatta", "Sayuti Melik", "Soekarno"],
        answer: "Sayuti Melik"
      },

      {
        question: "Siapa pendiri Taman Siswa?",
        options: ["Ki Hajar Dewantara", "Kartini", "Diponegoro"],
        answer: "Ki Hajar Dewantara"
      },

      {
        question: "Tanggal lahir Pancasila diperingati pada?",
        options: ["1 Juni", "17 Agustus", "10 November"],
        answer: "1 Juni"
      },

      {
        question: "Perang Puputan berasal dari daerah?",
        options: ["Aceh", "Bali", "Papua"],
        answer: "Bali"
      },

      {
        question: "Siapa tokoh pencetus Sumpah Pemuda?",
        options: ["Soekarno", "Pemuda Indonesia", "Soeharto"],
        answer: "Pemuda Indonesia"
      }
    ]
  }

];

  // --------------------------
  // CURRENT LEVEL
  // --------------------------
  const [levelIndex, setLevelIndex] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);



  // --------------------------
  // ANSWER
  // --------------------------
  const handleAnswer = (opt) => {

    const currentLevel = levels[levelIndex];
    const currentData =
      currentLevel.questions[currentQuestion];

      
  // =========================
  // BENAR
  // =========================
   if (opt === currentData.answer) {

     setCorrectAnswers(prev => prev + 1);

  setNotification("✅ Jawaban Benar!");

  const newScore =
    score + currentLevel.rewardScore;

  setScore(newScore);
 

  
 

}
  // =========================
  // SALAH
  // =========================
  
    else {

    setNotification(
      `❌ Salah!`
    );

  }

 // Soal Berikutnya
  setTimeout(() => {

    setNotification("");

    // lanjut soal
    if (
      currentQuestion + 1 <
      currentLevel.questions.length
    ) {

      setCurrentQuestion(prev => prev + 1);

    } 
  else {

  const finalCorrect =
    opt === currentData.answer
      ? correctAnswers + 1
      : correctAnswers;

  if(correctAnswers >= 7){

    setLevelPassed(true);

    if(levelIndex === 0){

      setUnlockedLevels(prev => {
        if(prev.includes(1)) return prev;
        return [...prev, 1];
      });

    }

    if(levelIndex === 1){

      setUnlockedLevels(prev => {
        if(prev.includes(2)) return prev;
        return [...prev, 2];
      });

    }

  } else {

    setLevelPassed(false);

  }

  setFinished(true);

}

  }, 1500);

};
     
  // --------------------------
  // SAVE SCORE
  // --------------------------
const saveScore = async () => {



  console.log({
    name,
    score,
    correctAnswers,
    levelIndex
  });
  
  try {

await axios.post(
    `${API}/save-score`,
    {
      name,
      score,
      correctAnswers,
      levelName: levels[levelIndex].name
    }
);

    alert("Hasil disimpan!");

    getScores();

  } catch(err){

  console.log(err);
  console.log(err.response?.data);

  alert(
    err.response?.data?.error ||
    "Gagal menyimpan!"
  );

}

};

const handleLogin = async () => {

  if (!username || !password) {
    alert("Isi username & password");
    return;
  }

  try {

    console.log("API =", API);

    const res = await axios.post(
      `${API}/login`,
      {
        username,
        password,
      }
    );

    if (res.data.success) {

      setIsLogin(true);
      console.log("LOGIN SUCCESS");
console.log(res.data);
console.log("isLogin akan diubah");
      setName(res.data.user.username);

      alert("Login berhasil!");

    } else {

      alert(res.data.message);

    }

  } catch (err) {

    console.log(err);

    alert(
      err.response?.data?.message ||
      err.message ||
      "Server error"
    );

  }

};

const handleRegister = async () => {

  if(!newUsername || !newPassword){

    alert("Isi username dan password");

    return;
  }

  try{

    const res = await axios.post(
    `${API}/register`,
    {
      username:newUsername,
      password:newPassword
    }
);

    alert(res.data.message);

    setShowRegister(false);

    setNewUsername("");
    setNewPassword("");

  }
  catch(err){

    console.log(err);

    alert(
      err.response?.data?.message ||
      "Gagal membuat akun"
    );

  }

};

const handleLogout = () => {

  const confirmLogout = window.confirm(
    "Yakin ingin logout?"
  );

  if(!confirmLogout) return;

  setIsLogin(false);

  // tidak perlu dihapus

  setName("");

  setScore(0);

  setLevelIndex(null);
  setCurrentQuestion(0);
  setCorrectAnswers(0);

  setFinished(false);

  setUnlockedLevels([0]);

  setPage("quiz");

};

  // --------------------------
  // GET LEADERBOARD
  // --------------------------
  const getScores = async () => {

const res = await axios.get(
    `${API}/scores`
);

    setScores(res.data);
  };

  useEffect(() => {
    getScores();
  }, []);

  // --------------------------
// RESET LEADERBOARD
// --------------------------
const resetLeaderboard = async () => {

  const confirmReset = window.confirm(
    "Yakin ingin menghapus semua leaderboard?"
  );

  if(!confirmReset) return;

  try {

await axios.delete(
    `${API}/reset-scores`
);

    alert("Leaderboard berhasil direset!");

    setScores([]);

  } catch (err) {

    console.log(err);

    alert("Gagal reset leaderboard");

  }

};
  // --------------------------
  // RESET GAME
  // --------------------------
 const resetGame = () => {

  console.log("RESET GAME");

  setFinished(false);
  setCurrentQuestion(0);
  setCorrectAnswers(0);
  setLevelIndex(null);
  setShowMaterial(true);

};

console.log("===============");
console.log("isLogin =", isLogin);
console.log("name =", name);
console.log("page =", page);
  return (

  !isLogin ? (

<div className="login-page">

 <div className="login-card">

  {!showRegister ? (

    <>
      <h1>🎮 LOGIN GAME</h1>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e)=>
          setUsername(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e)=>
          setPassword(e.target.value)
        }
      />

      <button onClick={handleLogin}>
        LOGIN
      </button>

      <button
        onClick={() =>
          setShowRegister(true)
        }
      >
        ➕ Buat Akun Baru
      </button>

    </>

  ) : (

    <>
      <h1>📝 Registrasi Pemain</h1>

      <input
        type="text"
        placeholder="Username Baru"
        value={newUsername}
        onChange={(e)=>
          setNewUsername(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={newPassword}
        onChange={(e)=>
          setNewPassword(e.target.value)
        }
      />

      <button onClick={handleRegister}>
        Simpan Akun
      </button>

      <button
        onClick={() =>
          setShowRegister(false)
        }
      >
        Kembali ke Login
      </button>

    </>

  )}

</div>
</div>

) : (
  <div className="app">

      {/* SIDEBAR */}
      <div className="sidebar">

        <h2>🎮 Game Quiz</h2>

        <button
          onClick={() =>
            setPage("quiz")
          }
        >
          Quiz
        </button>

        <button
          onClick={() =>
            setPage("leaderboard")
          }
        >
          Leaderboard
        </button>

      </div>

      {/* MAIN */}
      <div className="main">

        {/* NAVBAR */}
 <div className="navbar">

  <img src={heroImg} className="hero-img" />

  <h1>Gamifikasi Kuis</h1>

  <div className="player-info">

    <img
      src={avatarImg}
      className="avatar"
    />

    <span>{name}</span>

  </div>

  <span>⭐ {score} Poin</span>

  <button
    className="logout-btn"
    onClick={handleLogout}
  >
    🚪 Logout
  </button>

</div>

        {/* ===================== */}
        {/* QUIZ PAGE */}
        {/* ===================== */}
        {page==="quiz" && (

          <div className="card">



  {/* PILIH LEVEL */}
           {levelIndex === null ? (

  <div className="level-select">

    <h1>📚 Pilih Level</h1>

    <div className="level-grid">

      {levels.map((lvl, index) => (

        <div
          key={index}
          className="level-card"
        >

          <h2>Level {index + 1}</h2>

          <h3>{lvl.name}</h3>

          <p>
            {lvl.questions.length} Soal
          </p>

<button

  disabled={
    !unlockedLevels.includes(index)
  }

  onClick={() => {

    if(name.trim() === ""){

      alert(
        "Masukkan nama pemain terlebih dahulu!"
      );

      return;
    }

    setLevelIndex(index);

    setShowMaterial(true);

  }}

>

  {
    unlockedLevels.includes(index)
    ? "Main ▶"
    : "🔒 Terkunci"
  }

</button>

        </div>

      ))}

    </div>

  </div>

) : showMaterial ? (
/* ========================= */
  /* MATERI */
  /* ========================= */

  <div className="material-box">

    <h2>
      📚 Materi Level {levelIndex + 1}
    </h2>

    <h3>
      {levels[levelIndex].material.title}
    </h3>

    <p className="material-text">
      {levels[levelIndex].material.content}
    </p>

    <button
  className="back-btn"
  onClick={() => {

    setLevelIndex(null);
    setShowMaterial(true);

  }}
>
  ⬅ Kembali
</button>

    <button
      onClick={() => setShowMaterial(false)}
    >
      Mulai Kuis 🚀
    </button>

  </div>

) : finished ? (

<div className="finish-screen">

  <h1>🎉 Level Selesai!</h1>

  <p>Skor: {score}</p>

  <p>
  Jawaban Benar:
  {" "}
  {correctAnswers}/10
</p>

{correctAnswers >= 7 ? (

  <h3 style={{color:"lime"}}>
    🔓 Level Berikutnya Terbuka!
  </h3>

) : (

  <h3 style={{color:"orange"}}>
    🔒 Minimal 7 Jawaban Benar
  </h3>

)}

  <button onClick={saveScore}>
    Simpan Hasil
  </button>

<button onClick={resetGame}>
  Main Lagi
</button>

<button onClick={() => {


  setFinished(false);
  setCorrectAnswers(0);
  setCurrentQuestion(0);

  if (
    correctAnswers >= 7 &&
    levelIndex < levels.length - 1
  ) {

    setLevelIndex(levelIndex + 1);
    setShowMaterial(true);

  } else {

    setLevelIndex(null);
    setShowMaterial(true);

  }

}}>
  Level Berikutnya ▶
</button>

</div>

) : (

   /* ========================= */
  /* QUIZ */
  /* ========================= */

<div>

  {/* LEVEL */}
  <div className="level-tag">
    🎯 Level {levelIndex + 1}
    {" - "}
    {levels[levelIndex].name}
  </div>

  {/* PERTANYAAN */}
  <h2>
    {
      levels[levelIndex]
      .questions[currentQuestion]
      .question
    }
  </h2>

  {/* NOTIFIKASI */}
  {notification && (

    <div className="notification">
      {notification}
    </div>

  )}

  

  {/* PILIHAN JAWABAN */}
  {
    levels[levelIndex]
    .questions[currentQuestion]
    .options
    .map((opt, i) => (

      <button
        key={i}
        onClick={() => handleAnswer(opt)}
      >
        {opt}
      </button>

    ))
  }

</div>

            )}

          </div>

        )}

{/* ===================== */}
{/* LEADERBOARD */}
{/* ===================== */}
{page==="leaderboard" && (

  <div className="card">

    <h2>
      🏆 Leaderboard
    </h2>

<div className="filter-buttons">

  <button
    onClick={() => setFilterLevel("Semua")}
  >
    Semua
  </button>

  <button
    onClick={() => setFilterLevel("Mudah")}
  >
    🟢 Mudah
  </button>

  <button
    onClick={() => setFilterLevel("Sedang")}
  >
    🟡 Sedang
  </button>

  <button
    onClick={() => setFilterLevel("Sulit")}
  >
    🔴 Sulit
  </button>

</div>

    <button
      onClick={resetLeaderboard}
    >
      🗑 Reset Leaderboard
    </button>

    {/* ====================== */}
    {/* LEVEL MUDAH */}
    {/* ====================== */}

    {(filterLevel === "Semua" ||
  filterLevel === "Mudah") && (

<div className="leader-section">

      <h3>🟢 Level Mudah</h3>

      {
        scores
        .filter(
          s => s.levelName === "Mudah"
        )
        .map((s,i)=>{

          const playerLevel =
          Math.floor(
            Number(s.xp || 0) / 50
          ) + 1;

          return(

            <div
              key={i}
              className="leader-row"
            >

              <div className="rank-col">
                {i===0 && "🥇"}
                {i===1 && "🥈"}
                {i===2 && "🥉"}
                {i>2 && `${i+1}.`}
              </div>

<div className="name-col">

  <img
    src={avatarImg}
    className="avatar-small"
  />

  <span>{s.name}</span>

</div>

              <div className="score-col">
                {s.score} Poin
              </div>

              <div className="level-col">

                <div className="level-badge mudah">

                  Mudah

                </div>

                

              </div>

            </div>

          );

        })
      }

    </div>

)}

    {/* ====================== */}
    {/* LEVEL SEDANG */}
    {/* ====================== */}

    {(filterLevel === "Semua" ||
  filterLevel === "Sedang") && (

<div className="leader-section">
      <h3>🟡 Level Sedang</h3>

      {
        scores
        .filter(
          s => s.levelName === "Sedang"
        )
        .map((s,i)=>{

          const playerLevel =
          Math.floor(
            Number(s.xp || 0) / 50
          ) + 1;

          return(

            <div
              key={i}
              className="leader-row"
            >

              <div className="rank-col">
                {i===0 && "🥇"}
                {i===1 && "🥈"}
                {i===2 && "🥉"}
                {i>2 && `${i+1}.`}
              </div>

<div className="name-col">

  <img
    src={avatarImg}
    className="avatar-small"
  />

  <span>{s.name}</span>

</div>

              <div className="score-col">
                {s.score} Poin
              </div>

              <div className="level-col">

                <div className="level-badge sedang">
                    
                    Sedang
                 

                </div>

                

              </div>

            </div>

          );

        })
      }

    </div>
  )}
    {/* ====================== */}
    {/* LEVEL SULIT */}
    {/* ====================== */}

    {(filterLevel === "Semua" ||
  filterLevel === "Sulit") && (

<div className="leader-section">

      <h3>🔴 Level Sulit</h3>

      {
        scores
        .filter(
          s => s.levelName === "Sulit"
        )
        .map((s,i)=>{

          const playerLevel =
          Math.floor(
            Number(s.xp || 0) / 50
          ) + 1;

          return(

            <div
              key={i}
              className="leader-row"
            >

              <div className="rank-col">
                {i===0 && "🥇"}
                {i===1 && "🥈"}
                {i===2 && "🥉"}
                {i>2 && `${i+1}.`}
              </div>

<div className="name-col">

  <img
    src={avatarImg}
    className="avatar-small"
  />

  <span>{s.name}</span>

</div>

              <div className="score-col">
                {s.score} Poin
              </div>

              <div className="level-col">

                <div className="level-badge sulit">

              Sulit

                </div>

                

              </div>

            </div>

          );

        })
      }

    </div>
  )}

  {/* LEVEL UP POPUP */}
      {showLevelUp && (

        <div className="levelup-popup">

          <div className="levelup-box">

            <h1>🎉 LEVEL UP!</h1>

            <h2>
              Kamu Naik ke Level {oldLevel}
            </h2>

            <div className="sparkle">
              ✨ ⚔️ ✨
            </div>

          </div>

        </div>

      )}
  </div>

)}

      </div>

    </div>


    
  )  
);
}