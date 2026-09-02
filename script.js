const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const content = document.getElementById("content");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const typewriter = document.getElementById("typewriter");

const text = "كل سنة وإنتِ طيبة يا ملق ❤️\\nأتمنى السنة الجديدة من عمرك تكون أخف وأجمل، وتلاقي فيها كل حاجة نفسك فيها. تفضلي دايمًا بنفس الضحكة الحلوة دي، ومهما كبرت السنين تفضلي بنفس الروح الجميلة. النهارده يومك، فانبسطـي على قد ما تقدري… لأنك تستاهلي كل حاجة حلوة في الدنيا. 🎂✨";

function typeText(str, i=0){
  if(i < str.length){
    typewriter.innerHTML += str[i] === "\\n" ? "<br>" : str[i];
    setTimeout(()=>typeText(str,i+1), 28);
  }
}

function hearts(){
  const h = document.createElement("div");
  h.className="heart";
  h.textContent=["❤","♡","✨","💕"][Math.floor(Math.random()*4)];
  h.style.left=Math.random()*100+"vw";
  h.style.fontSize=(12+Math.random()*22)+"px";
  h.style.animationDuration=(5+Math.random()*5)+"s";
  h.style.opacity=.45+Math.random()*.45;
  document.getElementById("hearts").appendChild(h);
  setTimeout(()=>h.remove(),10000);
}

openBtn.addEventListener("click", async ()=>{
  opening.classList.add("hidden");
  content.classList.remove("hidden");
  typeText(text);
  for(let i=0;i<18;i++) setTimeout(hearts,i*100);
  setInterval(hearts,700);

  try{
    await music.play();
  }catch(e){
    // Browser may require another interaction if the audio file is missing.
    musicBtn.textContent="🎵 تشغيل الأغنية";
  }
});

musicBtn.addEventListener("click", async ()=>{
  if(music.paused){
    try{await music.play(); musicBtn.textContent="🎵 إيقاف الأغنية";}
    catch(e){alert("حطي ملف الأغنية باسم birthday-song.mp3 داخل مجلد assets.");}
  }else{
    music.pause();
    musicBtn.textContent="🎵 تشغيل الأغنية";
  }
});
