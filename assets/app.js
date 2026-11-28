(function(){
function closeNav(restoreFocus){
  var nv=document.getElementById("mainNav"),bd=document.getElementById("navBackdrop"),nt=document.querySelector(".nav-toggle");
  if(!nv)return;
  nv.classList.remove("open");
  if(bd)bd.classList.remove("open");
  document.body.classList.remove("nav-locked");
  if(nt){
    nt.setAttribute("aria-expanded","false");
    if(restoreFocus)nt.focus();
  }
}
function closeLangMenus(restoreFocus){
  document.querySelectorAll(".lang-menu.open").forEach(function(m){
    m.classList.remove("open");
    var b=m.previousElementSibling;
    if(b&&b.classList.contains("lang-btn")){
      b.setAttribute("aria-expanded","false");
      if(restoreFocus)b.focus();
    }
  });
}
document.addEventListener("click",function(e){
  var sw=e.target.closest(".lang-switcher");
  if(sw){
    var lb=e.target.closest(".lang-btn"),lm=sw.querySelector(".lang-menu");
    if(lb&&lm){
      var isOpen=lm.classList.contains("open");
      lb.setAttribute("aria-expanded",isOpen?"true":"false");
      if(isOpen)closeNav(false);
    }
  }else{
    closeLangMenus(false);
  }
  var nt=e.target.closest(".nav-toggle"),nv=document.getElementById("mainNav"),bd=document.getElementById("navBackdrop");
  if(nt&&nv){
    closeLangMenus(false);
    var open=nv.classList.toggle("open");
    if(bd)bd.classList.toggle("open",open);
    document.body.classList.toggle("nav-locked",open);
    nt.setAttribute("aria-expanded",open?"true":"false");
  }else if(e.target.closest("#navBackdrop")||e.target.closest("#mainNav a")){
    closeNav(false);
  }
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"){
    var nv=document.getElementById("mainNav");
    if(nv&&nv.classList.contains("open"))closeNav(true);
    if(document.querySelector(".lang-menu.open"))closeLangMenus(true);
  }
});
if(window.matchMedia){
  window.matchMedia("(min-width:769px)").addEventListener("change",function(ev){if(ev.matches)closeNav(false);});
}

(function initGeoBanner(){
  var curLang=(document.documentElement.lang||"tr").split("-")[0].toLowerCase();
  try{if(localStorage.getItem("lang_banner_off")==="1")return;}catch(e){}
  document.querySelectorAll(".lang-menu a").forEach(function(a){
    a.addEventListener("click",function(){try{localStorage.setItem("lang_banner_off","1");}catch(e){}});
  });

  var COUNTRY_LANG={
    TR:"tr",CY:"tr",
    US:"en",GB:"en",CA:"en",AU:"en",NZ:"en",IE:"en",IN:"en",SG:"en",ZA:"en",NG:"en",PK:"en",PH:"en",
    SA:"ar",AE:"ar",EG:"ar",IQ:"ar",JO:"ar",KW:"ar",QA:"ar",OM:"ar",BH:"ar",LB:"ar",MA:"ar",DZ:"ar",TN:"ar",LY:"ar",SY:"ar",
    ES:"es",MX:"es",AR:"es",CO:"es",CL:"es",PE:"es",VE:"es",EC:"es",GT:"es",CU:"es",DO:"es",UY:"es",
    FR:"fr",BE:"fr",LU:"fr",MC:"fr",SN:"fr",CI:"fr",
    DE:"de",AT:"de",CH:"de",LI:"de",
    RU:"ru",BY:"ru",KZ:"ru",KG:"ru",TJ:"ru",UZ:"ru",AZ:"ru",
    BR:"pt",PT:"pt",AO:"pt",MZ:"pt",
    IT:"it",SM:"it",VA:"it",
    NL:"nl",SR:"nl",
    PL:"pl",
    JP:"ja",
    CN:"zh",TW:"zh",HK:"zh",MO:"zh"
  };

  var PROMPTS={
    tr:{flag:"🇹🇷",msg:"Bu sayfayı Türkçe görüntülemek ister misiniz?",btn:"Türkçe'ye geç"},
    en:{flag:"🇬🇧",msg:"Would you like to view this page in English?",btn:"Switch to English"},
    ar:{flag:"🇸🇦",msg:"هل تود عرض هذه الصفحة باللغة العربية؟",btn:"العربية"},
    es:{flag:"🇪🇸",msg:"¿Quieres ver esta página en Español?",btn:"Cambiar a Español"},
    fr:{flag:"🇫🇷",msg:"Souhaitez-vous afficher cette page en Français ?",btn:"Passer en Français"},
    de:{flag:"🇩🇪",msg:"Möchten Sie diese Seite auf Deutsch anzeigen?",btn:"Auf Deutsch wechseln"},
    ru:{flag:"🇷🇺",msg:"Хотите открыть эту страницу на русском языке?",btn:"Перейти на русский"},
    pt:{flag:"🇧🇷",msg:"Deseja visualizar esta página em Português?",btn:"Mudar para Português"},
    it:{flag:"🇮🇹",msg:"Vuoi visualizzare questa pagina in Italiano?",btn:"Passa all'Italiano"},
    nl:{flag:"🇳🇱",msg:"Wilt u deze pagina in het Nederlands bekijken?",btn:"Naar Nederlands"},
    pl:{flag:"🇵🇱",msg:"Czy chcesz wyświetlić tę stronę po polsku?",btn:"Przejdź na Polski"},
    ja:{flag:"🇯🇵",msg:"このページを日本語で表示しますか？",btn:"日本語に切り替え"},
    zh:{flag:"🇨🇳",msg:"您想以简体中文浏览此页面吗？",btn:"切换为中文"}
  };

  function getTargetHref(lang){
    var links=document.querySelectorAll(".lang-menu a");
    for(var i=0;i<links.length;i++){
      var h=links[i].getAttribute("href")||"";
      if(lang==="tr"){
        if(h==="/"||(h.indexOf("/en/")!==0&&h.indexOf("/ar/")!==0&&h.indexOf("/es/")!==0&&h.indexOf("/fr/")!==0&&h.indexOf("/de/")!==0&&h.indexOf("/ru/")!==0&&h.indexOf("/pt/")!==0&&h.indexOf("/it/")!==0&&h.indexOf("/nl/")!==0&&h.indexOf("/pl/")!==0&&h.indexOf("/ja/")!==0&&h.indexOf("/zh/")!==0))return h;
      }else if(h.indexOf("/"+lang+"/")===0){
        return h;
      }
    }
    return null;
  }

  function showBanner(targetLang){
    if(!targetLang||targetLang===curLang||!PROMPTS[targetLang])return;
    var href=getTargetHref(targetLang);
    if(!href)return;
    var p=PROMPTS[targetLang];
    var bar=document.createElement("div");
    bar.className="lang-banner";
    bar.setAttribute("role","region");
    bar.setAttribute("aria-label","Language suggestion");
    bar.innerHTML='<span>'+p.flag+' '+p.msg+'</span><a class="lang-banner-btn" href="'+href+'">'+p.btn+'</a><button type="button" class="lang-banner-close" aria-label="Close">✕</button>';
    bar.querySelector(".lang-banner-btn").addEventListener("click",function(){
      try{localStorage.setItem("lang_banner_off","1");}catch(e){}
    });
    bar.querySelector(".lang-banner-close").addEventListener("click",function(){
      try{localStorage.setItem("lang_banner_off","1");}catch(e){}
      bar.remove();
    });
    document.body.insertBefore(bar,document.body.firstChild);
  }

  function fallbackLang(){
    var nav=(navigator.language||"").split("-")[0].toLowerCase();
    if(PROMPTS[nav])return nav;
    try{
      var tz=Intl.DateTimeFormat().resolvedOptions().timeZone||"";
      if(tz.indexOf("Istanbul")!==-1)return"tr";
      if(tz.indexOf("Tokyo")!==-1)return"ja";
      if(tz.indexOf("Shanghai")!==-1||tz.indexOf("Taipei")!==-1)return"zh";
      if(tz.indexOf("Berlin")!==-1||tz.indexOf("Vienna")!==-1)return"de";
      if(tz.indexOf("Paris")!==-1)return"fr";
      if(tz.indexOf("Madrid")!==-1)return"es";
      if(tz.indexOf("Rome")!==-1)return"it";
      if(tz.indexOf("Amsterdam")!==-1)return"nl";
      if(tz.indexOf("Warsaw")!==-1)return"pl";
      if(tz.indexOf("Moscow")!==-1)return"ru";
      if(tz.indexOf("Sao_Paulo")!==-1||tz.indexOf("Lisbon")!==-1)return"pt";
      if(tz.indexOf("Riyadh")!==-1||tz.indexOf("Dubai")!==-1||tz.indexOf("Cairo")!==-1)return"ar";
    }catch(e){}
    return null;
  }

  try{
    var cached=sessionStorage.getItem("geo_country");
    if(cached){showBanner(COUNTRY_LANG[cached]||fallbackLang());return;}
  }catch(e){}

  if(window.fetch){
    var done=false;
    var timer=setTimeout(function(){if(!done){done=true;showBanner(fallbackLang());}},1500);
    fetch("https://api.country.is/").then(function(r){return r.json()}).then(function(d){
      if(done)return;done=true;clearTimeout(timer);
      var cc=(d&&d.country)?d.country.toUpperCase():"";
      try{if(cc)sessionStorage.setItem("geo_country",cc);}catch(e){}
      showBanner(COUNTRY_LANG[cc]||fallbackLang());
    }).catch(function(){
      if(done)return;done=true;clearTimeout(timer);
      showBanner(fallbackLang());
    });
  }else{
    showBanner(fallbackLang());
  }
})();

var pre=document.getElementById("preview"),err=document.getElementById("err");
if(!pre||!err)return;

var lang=(document.documentElement.lang||"tr").split("-")[0].toLowerCase();
var I18N={
  tr:{
    ssid:"Ağ adını (SSID) girin.",text:"Metin veya bağlantı girin.",wa:"Telefon numarasını ülke koduyla girin.",
    mail:"Alıcı e-posta adresini girin.",tel:"Telefon numarasını girin.",name:"Ad soyad girin.",
    geo:"Geçerli bir enlem ve boylam girin.",
    noqr:"Karekod kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edip sayfayı yenileyin.",
    nobar:"Barkod kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edip sayfayı yenileyin.",
    val:"Bir değer girin.",badbar:"Bu değer seçilen barkod türüne uygun değil.",fail:"Oluşturulamadı.",
    qr:"karekod",bar:"barkod",nocp:"Bu tarayıcı kopyalamayı desteklemiyor, PNG indirin.",
    cpd:"Kopyalandı",cp:"Kopyala",cpfail:"Kopyalanamadı, PNG indirin."
  },
  en:{
    ssid:"Enter network name (SSID).",text:"Enter text or URL.",wa:"Enter phone number with country code.",
    mail:"Enter recipient email.",tel:"Enter phone number.",name:"Enter full name.",
    geo:"Enter valid latitude and longitude.",
    noqr:"QR library failed to load. Check your connection and refresh.",
    nobar:"Barcode library failed to load. Check your connection and refresh.",
    val:"Enter a value.",badbar:"This value is not valid for the selected barcode type.",fail:"Could not generate.",
    qr:"qr-code",bar:"barcode",nocp:"Clipboard copy is not supported in this browser, please download PNG.",
    cpd:"Copied",cp:"Copy",cpfail:"Copy failed, please download PNG."
  },
  ar:{
    ssid:"أدخل اسم الشبكة (SSID).",text:"أدخل نصاً أو رابطاً.",wa:"أدخل رقم الهاتف مع رمز الدولة.",
    mail:"أدخل البريد الإلكتروني للمستلم.",tel:"أدخل رقم الهاتف.",name:"أدخل الاسم الكامل.",
    geo:"أدخل خط عرض وخط طول صحيحين.",
    noqr:"تعذر تحميل مكتبة QR. تحقق من اتصالك وأعد تحميل الصفحة.",
    nobar:"تعذر تحميل مكتبة الباركود. تحقق من اتصالك وأعد تحميل الصفحة.",
    val:"أدخل قيمة.",badbar:"هذه القيمة غير صالحة لنوع الباركود المحدد.",fail:"تعذر الإنشاء.",
    qr:"qr-code",bar:"barcode",nocp:"النسخ غير مدعوم في هذا المتصفح، يرجى تحميل PNG.",
    cpd:"تم النسخ",cp:"نسخ",cpfail:"فشل النسخ، يرجى تحميل PNG."
  },
  es:{
    ssid:"Ingresa el nombre de la red (SSID).",text:"Ingresa un texto o enlace.",wa:"Ingresa el número con código de país.",
    mail:"Ingresa el correo del destinatario.",tel:"Ingresa el número de teléfono.",name:"Ingresa el nombre completo.",
    geo:"Ingresa latitud y longitud válidas.",
    noqr:"No se pudo cargar la biblioteca QR. Revisa tu conexión.",
    nobar:"No se pudo cargar la biblioteca de códigos de barras.",
    val:"Ingresa un valor.",badbar:"Este valor no es válido para el tipo seleccionado.",fail:"No se pudo generar.",
    qr:"codigo-qr",bar:"codigo-barras",nocp:"Este navegador no soporta copiar, descarga PNG.",
    cpd:"Copiado",cp:"Copiar",cpfail:"Error al copiar, descarga PNG."
  },
  fr:{
    ssid:"Entrez le nom du réseau (SSID).",text:"Entrez un texte ou un lien.",wa:"Entrez le numéro avec l'indicatif pays.",
    mail:"Entrez l'e-mail du destinataire.",tel:"Entrez le numéro de téléphone.",name:"Entrez le nom complet.",
    geo:"Entrez une latitude et une longitude valides.",
    noqr:"Échec du chargement de la bibliothèque QR.",
    nobar:"Échec du chargement de la bibliothèque code-barres.",
    val:"Entrez une valeur.",badbar:"Cette valeur n'est pas valide pour ce type de code-barres.",fail:"Échec de génération.",
    qr:"qr-code",bar:"code-barres",nocp:"Copie non prise en charge, téléchargez le PNG.",
    cpd:"Copié",cp:"Copier",cpfail:"Échec de la copie, téléchargez le PNG."
  },
  de:{
    ssid:"Netzwerknamen (SSID) eingeben.",text:"Text oder Link eingeben.",wa:"Telefonnummer mit Ländervorwahl eingeben.",
    mail:"Empfänger-E-Mail eingeben.",tel:"Telefonnummer eingeben.",name:"Vollständigen Namen eingeben.",
    geo:"Gültigen Breiten- und Längengrad eingeben.",
    noqr:"QR-Bibliothek konnte nicht geladen werden.",
    nobar:"Barcode-Bibliothek konnte nicht geladen werden.",
    val:"Einen Wert eingeben.",badbar:"Dieser Wert ist für diesen Barcode-Typ ungültig.",fail:"Erstellung fehlgeschlagen.",
    qr:"qr-code",bar:"barcode",nocp:"Kopieren nicht unterstützt, bitte PNG herunterladen.",
    cpd:"Kopiert",cp:"Kopieren",cpfail:"Kopieren fehlgeschlagen, bitte PNG herunterladen."
  },
  ru:{
    ssid:"Введите имя сети (SSID).",text:"Введите текст или ссылку.",wa:"Введите номер с кодом страны.",
    mail:"Введите email получателя.",tel:"Введите номер телефона.",name:"Введите полное имя.",
    geo:"Введите корректные широту и долготу.",
    noqr:"Не удалось загрузить библиотеку QR.",
    nobar:"Не удалось загрузить библиотеку штрих-кодов.",
    val:"Введите значение.",badbar:"Значение не подходит для выбранного типа штрих-кода.",fail:"Ошибка создания.",
    qr:"qr-code",bar:"barcode",nocp:"Копирование не поддерживается, скачайте PNG.",
    cpd:"Скопировано",cp:"Копировать",cpfail:"Ошибка копирования, скачайте PNG."
  },
  pt:{
    ssid:"Digite o nome da rede (SSID).",text:"Digite um texto ou link.",wa:"Digite o telefone com o código do país.",
    mail:"Digite o e-mail do destinatário.",tel:"Digite o número de telefone.",name:"Digite o nome completo.",
    geo:"Digite latitude e longitude válidas.",
    noqr:"Falha ao carregar biblioteca QR.",
    nobar:"Falha ao carregar biblioteca de código de barras.",
    val:"Digite um valor.",badbar:"Valor inválido para o tipo selecionado.",fail:"Não foi possível gerar.",
    qr:"qr-code",bar:"codigo-barras",nocp:"Cópia não suportada, baixe em PNG.",
    cpd:"Copiado",cp:"Copiar",cpfail:"Falha ao copiar, baixe em PNG."
  },
  it:{
    ssid:"Inserisci il nome della rete (SSID).",text:"Inserisci testo o link.",wa:"Inserisci numero con prefisso internazionale.",
    mail:"Inserisci l'email del destinatario.",tel:"Inserisci il numero di telefono.",name:"Inserisci nome e cognome.",
    geo:"Inserisci latitudine e longitudine valide.",
    noqr:"Impossibile caricare la libreria QR.",
    nobar:"Impossibile caricare la libreria codici a barre.",
    val:"Inserisci un valore.",badbar:"Valore non valido per il formato selezionato.",fail:"Generazione non riuscita.",
    qr:"codice-qr",bar:"codice-barre",nocp:"Copia non supportata, scarica PNG.",
    cpd:"Copiato",cp:"Copia",cpfail:"Copia fallita, scarica PNG."
  },
  nl:{
    ssid:"Voer netwerknaam (SSID) in.",text:"Voer tekst of link in.",wa:"Voer telefoonnummer met landcode in.",
    mail:"Voer e-mailadres ontvanger in.",tel:"Voer telefoonnummer in.",name:"Voer volledige naam in.",
    geo:"Voer geldige breedte- en lengtegraad in.",
    noqr:"Kan QR-bibliotheek niet laden.",
    nobar:"Kan barcode-bibliotheek niet laden.",
    val:"Voer een waarde in.",badbar:"Deze waarde is ongeldig voor dit barcodetype.",fail:"Kan niet genereren.",
    qr:"qr-code",bar:"barcode",nocp:"Kopiëren niet ondersteund, download PNG.",
    cpd:"Gekopieerd",cp:"Kopiëren",cpfail:"Kopiëren mislukt, download PNG."
  },
  pl:{
    ssid:"Wpisz nazwę sieci (SSID).",text:"Wpisz tekst lub link.",wa:"Wpisz numer z kodem kraju.",
    mail:"Wpisz adres e-mail odbiorcy.",tel:"Wpisz numer telefonu.",name:"Wpisz imię i nazwisko.",
    geo:"Wpisz poprawną szerokość i długość geograficzną.",
    noqr:"Nie udało się załadować biblioteki QR.",
    nobar:"Nie udało się załadować biblioteki kodów kreskowych.",
    val:"Wpisz wartość.",badbar:"Wartość niepoprawna dla wybranego typu.",fail:"Błąd generowania.",
    qr:"kod-qr",bar:"kod-kreskowy",nocp:"Kopiowanie nieobsługiwane, pobierz PNG.",
    cpd:"Skopiowano",cp:"Kopiuj",cpfail:"Błąd kopiowania, pobierz PNG."
  },
  ja:{
    ssid:"ネットワーク名(SSID)を入力してください。",text:"テキストまたはURLを入力してください。",wa:"国番号付きの電話番号を入力してください。",
    mail:"宛先メールアドレスを入力してください。",tel:"電話番号を入力してください。",name:"氏名を入力してください。",
    geo:"有効な緯度・経度を入力してください。",
    noqr:"QRライブラリの読み込みに失敗しました。",
    nobar:"バーコードライブラリの読み込みに失敗しました。",
    val:"値を入力してください。",badbar:"選択したバーコード形式に対して無効な値です。",fail:"生成できませんでした。",
    qr:"qr-code",bar:"barcode",nocp:"クリップボードコピー非対応です。PNGをダウンロードしてください。",
    cpd:"コピーしました",cp:"コピー",cpfail:"コピーに失敗しました。PNGをダウンロードしてください。"
  },
  zh:{
    ssid:"请输入网络名称 (SSID)。",text:"请输入文本或链接。",wa:"请输入带国家代码的电话号码。",
    mail:"请输入收件人邮箱。",tel:"请输入电话号码。",name:"请输入姓名。",
    geo:"请输入有效的经纬度。",
    noqr:"无法加载二维码库，请检查网络并刷新。",
    nobar:"无法加载条形码库，请检查网络并刷新。",
    val:"请输入值。",badbar:"该值不适用于所选的条形码类型。",fail:"生成失败。",
    qr:"qr-code",bar:"barcode",nocp:"此浏览器不支持复制，请下载 PNG。",
    cpd:"已复制",cp:"复制",cpfail:"复制失败，请下载 PNG。"
  }
};
var T=I18N[lang]||I18N.en;

var $=function(i){return document.getElementById(i)},mode=document.body.dataset.mode,cur=null;
function qrPayload(){var t=$("qrType").value,v=function(i){return $(i).value.trim()},need=function(x,m){if(!x)throw new Error(m)};
if(t==="text"){var s=$("qrText").value;need(s,T.text);return s}
if(t==="wifi"){need(v("wSsid"),T.ssid);var enc=$("wEnc").value,esc=function(x){return x.replace(/([\\;,:"])/g,"\\$1")};return"WIFI:T:"+enc+";S:"+esc(v("wSsid"))+";"+(enc==="nopass"?"":"P:"+esc($("wPass").value)+";")+($("wHid").checked?"H:true;":"")+";"}
if(t==="wa"){var d=v("waNum").replace(/\D/g,"");need(d,T.wa);var m=$("waMsg").value.trim();return"https://wa.me/"+d+(m?"?text="+encodeURIComponent(m):"")}
if(t==="mail"){need(v("mTo"),T.mail);var p=[];if(v("mSub"))p.push("subject="+encodeURIComponent(v("mSub")));if($("mBody").value.trim())p.push("body="+encodeURIComponent($("mBody").value.trim()));return"mailto:"+v("mTo")+(p.length?"?"+p.join("&"):"")}
if(t==="tel"){var n=v("tNum").replace(/[^\d+]/g,"");need(n,T.tel);return"tel:"+n}
if(t==="vcard"){need(v("vName"),T.name);var e=function(x){return x.replace(/([,;])/g,"\\$1")},L=["BEGIN:VCARD","VERSION:3.0","FN:"+e(v("vName"))];if(v("vOrg"))L.push("ORG:"+e(v("vOrg")));if(v("vTel"))L.push("TEL:"+v("vTel"));if(v("vMail"))L.push("EMAIL:"+v("vMail"));if(v("vUrl"))L.push("URL:"+v("vUrl"));L.push("END:VCARD");return L.join("\n")}
var la=parseFloat(v("gLat").replace(",",".")),lo=parseFloat(v("gLng").replace(",","."));if(isNaN(la)||isNaN(lo)||Math.abs(la)>90||Math.abs(lo)>180)throw new Error(T.geo);return"geo:"+la+","+lo}
function qrBuild(){if(typeof qrcode==="undefined")throw new Error(T.noqr);var text=qrPayload();qrcode.stringToBytes=qrcode.stringToBytesFuncs["UTF-8"];var q=qrcode(0,$("qrEc").value);q.addData(text,"Byte");q.make();
var n=q.getModuleCount(),mg=4,tot=n+mg*2,fg=$("qrFg").value,bg=$("qrBg").value,cell=Math.max(1,Math.floor(parseInt($("qrSize").value,10)/tot)),side=cell*tot;
var c=document.createElement("canvas");c.width=c.height=side;var x=c.getContext("2d");x.fillStyle=bg;x.fillRect(0,0,side,side);x.fillStyle=fg;var path="";
for(var r=0;r<n;r++)for(var k=0;k<n;k++)if(q.isDark(r,k)){x.fillRect((k+mg)*cell,(r+mg)*cell,cell,cell);path+="M"+(k+mg)+" "+(r+mg)+"h1v1h-1z"}
var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+tot+' '+tot+'" width="'+side+'" height="'+side+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="'+bg+'"/><path d="'+path+'" fill="'+fg+'"/></svg>';
c.style.width=Math.min(320,side)+"px";return{svg:svg,canvas:c,show:c}}
function barBuild(){if(typeof JsBarcode==="undefined")throw new Error(T.nobar);var v=$("barText").value;if(!v)throw new Error(T.val);
var o={format:$("barFmt").value,height:+$("barH").value,lineColor:$("barFg").value,background:$("barBg").value,displayValue:$("barTxt").checked,margin:12,width:3,valid:function(ok){if(!ok)throw new Error(T.badbar)}};
var s=document.createElementNS("http://www.w3.org/2000/svg","svg");JsBarcode(s,v,o);var c=document.createElement("canvas");JsBarcode(c,v,o);
return{svg:new XMLSerializer().serializeToString(s),canvas:c,show:s}}
function curMode(){return mode==="both"?($("tabQr").getAttribute("aria-selected")==="true"?"qr":"bar"):mode}
function render(){err.textContent="";try{cur=curMode()==="qr"?qrBuild():barBuild();pre.textContent="";pre.appendChild(cur.show);pre.classList.remove("scan");void pre.offsetWidth;pre.classList.add("scan");$("dlPng").disabled=$("dlSvg").disabled=false;if($("cp"))$("cp").disabled=false}
catch(e){cur=null;pre.textContent="";err.textContent=e.message||T.fail;$("dlPng").disabled=$("dlSvg").disabled=true;if($("cp"))$("cp").disabled=true}}
function save(name,blob){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)}
function base(){return curMode()==="qr"?T.qr:T.bar}
$("dlPng").onclick=function(){if(cur)cur.canvas.toBlob(function(b){save(base()+".png",b)},"image/png")};
$("dlSvg").onclick=function(){if(cur)save(base()+".svg",new Blob([cur.svg],{type:"image/svg+xml"}))};
function show(){if(!$("qrType"))return;var t=$("qrType").value;document.querySelectorAll(".grp").forEach(function(g){g.hidden=g.dataset.type!==t});document.querySelectorAll(".tile").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.t===t)})}
function setTab(m){$("qrPane").hidden=m!=="qr";$("barPane").hidden=m!=="bar";$("tabQr").setAttribute("aria-selected",m==="qr");$("tabBar").setAttribute("aria-selected",m==="bar");render()}
if(mode==="both"){$("tabQr").onclick=function(){setTab("qr")};$("tabBar").onclick=function(){setTab("bar")}}
if($("qrType")&&$("qrType").tagName==="SELECT")$("qrType").addEventListener("change",show);
document.querySelectorAll(".tool input,.tool select,.tool textarea").forEach(function(el){el.addEventListener("input",render);el.addEventListener("change",render)});
document.querySelectorAll(".tile").forEach(function(b){b.onclick=function(){$("qrType").value=b.dataset.t;show();render()}});
if($("cp"))$("cp").onclick=function(){if(!cur)return;if(!navigator.clipboard||!window.ClipboardItem){err.textContent=T.nocp;return}cur.canvas.toBlob(function(b){navigator.clipboard.write([new ClipboardItem({"image/png":b})]).then(function(){$("cp").textContent=T.cpd;setTimeout(function(){$("cp").textContent=T.cp},1500)},function(){err.textContent=T.cpfail})})};
show();render()})();
