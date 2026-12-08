import React, {useMemo, useState} from "react";
import {createRoot} from "react-dom/client";
import "./style.css";

const content = {
  1: {
    "Matematik": [
      ["5 + 3 kaç eder?", ["6","7","8","9"], 2],
      ["12'den sonra hangi sayı gelir?", ["11","13","14","15"], 1],
      ["2, 4, 6, ... sıradaki sayı?", ["7","8","9","10"], 1],
      ["Bir üçgenin kaç köşesi vardır?", ["2","3","4","5"], 1]
    ],
    "Türkçe": [
      ["'Kalem' kaç hecedir?", ["1","2","3","4"], 1],
      ["Hangisi hayvan adıdır?", ["Masa","Kedi","Kitap","Kalem"], 1],
      ["'Mutlu' kelimesinin zıt anlamlısı?", ["Neşeli","Üzgün","Sevinçli","Keyifli"], 1]
    ],
    "Hayat Bilgisi": [
      ["Karşıya nereden geçmeliyiz?", ["Yol ortasından","Yaya geçidinden","Parktan","Bisiklet yolundan"], 1],
      ["Dişlerimizi neyle fırçalarız?", ["Tarak","Diş fırçası","Kaşık","Kalem"], 1]
    ]
  },
  2: {
    "Matematik": [
      ["36 + 27 kaçtır?", ["53","63","64","73"], 1],
      ["5'er ritmik sayarken 20'den sonra ne gelir?", ["22","24","25","30"], 2],
      ["Bir düzinede kaç tane vardır?", ["10","12","20","24"], 1],
      ["84 sayısının onlar basamağındaki rakam?", ["4","8","84","0"], 1]
    ],
    "Türkçe": [
      ["'Hızlı' kelimesinin eş anlamlısı?", ["Yavaş","Süratli","Sessiz","Güçlü"], 1],
      ["Hangisi soru cümlesidir?", ["Bugün geldim.","Nasılsın?","Kitap okuyorum.","Hava güzel."], 1]
    ],
    "Hayat Bilgisi": [
      ["Kırmızı trafik ışığı ne demektir?", ["Geç","Hazırlan","Dur","Hızlan"], 2],
      ["Hangisi sağlıklı alışkanlıktır?", ["El yıkamak","Çok şeker yemek","Geç yatmak","Diş fırçalamamak"], 0]
    ]
  },
  3: {
    "Matematik": [
      ["7 × 6 kaçtır?", ["36","42","48","56"], 1],
      ["360 sayısında kaç yüzlük vardır?", ["3","6","36","0"], 0],
      ["Bir saat kaç dakikadır?", ["30","45","60","100"], 2]
    ],
    "Türkçe": [
      ["'Cesur' kelimesinin eş anlamlısı?", ["Korkak","Yürekli","Çekingen","Üzgün"], 1],
      ["Hangisi neden-sonuç cümlesidir?", ["Kitap aldım.","Yağmur yağdığı için ıslandık.","Yarın geleceğim.","Hava güzel."], 1]
    ],
    "Fen Bilimleri": [
      ["Dünya'nın doğal uydusu hangisidir?", ["Güneş","Mars","Ay","Venüs"], 2],
      ["Duyu organlarımızdan hangisi işitmemizi sağlar?", ["Göz","Kulak","Burun","Dil"], 1]
    ]
  },
  4: {
    "Matematik": [
      ["240 ÷ 6 kaçtır?", ["30","35","40","45"], 2],
      ["3/4 kesrinde payda kaçtır?", ["3","4","7","12"], 1],
      ["125 × 4 kaçtır?", ["400","450","500","550"], 2]
    ],
    "Türkçe": [
      ["'Özgürlük' kelimesinin eş anlamlısı?", ["Bağımsızlık","Esaret","Korku","Üzüntü"], 0],
      ["Hangisi karşılaştırma cümlesidir?", ["Bugün geldim.","Ali, Ece'den daha uzundur.","Kitabımı buldum.","Yarın yağmur yağacak."], 1]
    ],
    "Fen Bilimleri": [
      ["Dünya'nın kendi ekseni etrafında dönmesi neyi oluşturur?", ["Mevsimleri","Gece ve gündüzü","Yılları","Ayları"], 1],
      ["Ses hangi ortamda yayılmaz?", ["Katı","Sıvı","Gaz","Boşluk"], 3]
    ],
    "Sosyal Bilgiler": [
      ["Türkiye'nin başkenti neresidir?", ["İstanbul","İzmir","Ankara","Bursa"], 2],
      ["Millî Mücadele'nin lideri kimdir?", ["Mustafa Kemal Atatürk","Mehmet Âkif Ersoy","Fatih Sultan Mehmet","Yunus Emre"], 0]
    ]
  }
};
const icons = {"Matematik":"🔢","Türkçe":"📚","Hayat Bilgisi":"🌍","Fen Bilimleri":"🔬","Sosyal Bilgiler":"🧭"};
function App(){
 const [grade,setGrade]=useState(1), [subject,setSubject]=useState("Tümü");
 const [game,setGame]=useState(null), [step,setStep]=useState(0), [score,setScore]=useState(0), [chosen,setChosen]=useState(null), [done,setDone]=useState(false);
 const subjects=Object.keys(content[grade]);
 const cards=useMemo(()=>subjects.filter(s=>subject==="Tümü"||s===subject).map(s=>({subject:s,questions:content[grade][s]})),[grade,subject]);
 const total=game?.questions.length||0;
 function start(item){setGame(item);setStep(0);setScore(0);setChosen(null);setDone(false)}
 function answer(i){if(chosen!==null)return;setChosen(i);if(i===game.questions[step][2])setScore(v=>v+1)}
 function next(){if(step+1>=total){setDone(true)}else{setStep(v=>v+1);setChosen(null)}}
 function close(){setGame(null)}
 return <><header><div className="nav wrap"><a className="brand" href="#"><span className="mark">✦</span>Ercan Öğretmen</a><nav><a href="#siniflar">Sınıflar</a><a href="#oyunlar">Eğitsel Oyunlar</a><a href="#hakkinda">Hakkımızda</a></nav></div></header>
 <main><section className="hero"><div className="wrap heroInner"><span className="eyebrow">İLKOKUL İÇİN ÖĞRENME VE KEŞİF ALANI</span><h1>Öğren, keşfet,<br/>oynayarak geliş!</h1><p>1, 2, 3 ve 4. sınıflar için eğitsel oyunlar ve etkileşimli etkinlikler. Öğrenmek burada çok daha keyifli!</p><a className="cta" href="#siniflar">Sınıfını seç <b>→</b></a><span className="note">✦ Ücretsiz etkinlikler · Hesap gerektirmez</span></div></section>
 <section className="wrap section" id="siniflar"><div className="sectionTitle"><div><h2>Hangi sınıftasın?</h2><p>Sınıfını seç, sana uygun etkinlikleri keşfet.</p></div></div><div className="grades">{[1,2,3,4].map(n=><button key={n} onClick={()=>{setGrade(n);setSubject("Tümü")}} className={"grade "+(grade===n?"selected":"")}><span className="gradeNo">{n}</span><strong>{n}. Sınıf</strong><small>{["Temel beceriler ve keşif","Öğren, pekiştir, ilerle","Yeni bilgiler, yeni oyunlar","Bilgini güçlendir"][n-1]}</small><span className="arrow">↗</span></button>)}</div></section>
 <section className="wrap section games" id="oyunlar"><div className="sectionTitle"><div><h2>{grade}. Sınıf Etkinlikleri</h2><p>Dersini seç ve oyunlara başla. Yeni etkinlikler zamanla eklenecek.</p></div></div><div className="filters">{["Tümü",...subjects].map(s=><button key={s} onClick={()=>setSubject(s)} className={subject===s?"active":""}>{s}</button>)}</div><div className="cards">{cards.map(item=><article className="card" key={item.subject}><div className="cardTop"><span>{icons[item.subject]}</span><b>{grade}. SINIF</b></div><div className="cardBody"><h3>{item.subject} oyunları</h3><p>{item.subject} becerilerini kısa ve eğlenceli sorularla pekiştir.</p><div className="cardFoot"><small>{item.questions.length} soruluk mini oyun</small><button onClick={()=>start(item)}>Oyuna başla →</button></div></div></article>)}</div></section>
 <section className="about" id="hakkinda"><div className="wrap aboutGrid"><div><b>🎯 Amaca uygun etkinlikler</b><p>İlkokul düzeyinde, sınıf seviyelerine göre düzenlenen öğrenme içerikleri.</p></div><div><b>🧩 Oynayarak öğrenme</b><p>Bilgiyi pekiştiren kısa, anlaşılır ve etkileşimli oyunlar.</p></div><div><b>🌱 Sürekli gelişen içerik</b><p>Yeni oyunlar, videolar ve çalışma sayfalarıyla büyüyen bir kaynak.</p></div></div></section></main>
 <footer><div className="wrap"><strong>✦ Ercan Öğretmen</strong><span>© {new Date().getFullYear()} · Eğitim ve paylaşım amacıyla hazırlanmıştır.</span></div></footer>
 {game&&<div className="overlay" role="dialog" aria-modal="true"><div className="modal"><button className="close" onClick={close}>×</button>{done?<div className="result"><div>🏆</div><h2>Tebrikler!</h2><p>{total} soruda {score} doğru cevap verdin.</p><button onClick={()=>start(game)}>Yeniden oyna</button></div>:<><small>{grade}. SINIF · {game.subject.toLocaleUpperCase("tr-TR")} · SORU {step+1}/{total}</small><div className="bar"><i style={{width:`${(step/total)*100}%`}}/></div><h2 className="question">{game.questions[step][0]}</h2><div className="answers">{game.questions[step][1].map((a,i)=><button key={a} disabled={chosen!==null} className={chosen===null?"":i===game.questions[step][2]?"correct":i===chosen?"wrong":""} onClick={()=>answer(i)}>{a}</button>)}</div><div className="feedback">{chosen!==null?(chosen===game.questions[step][2]?"Harika, doğru cevap! 🎉":"Bir sonraki soruda tekrar dene. 💪"):"Bir cevap seç."}</div><button className="next" disabled={chosen===null} onClick={next}>{step+1===total?"Sonucu gör":"Sonraki soru →"}</button></>}</div></div>}</>
}
createRoot(document.getElementById("root")).render(<App/>);
