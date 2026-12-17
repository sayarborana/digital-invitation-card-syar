var $=function(i){return document.getElementById(i)};
function toast(t){var e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},2600)}

/* petals */
(function(){var box=$('petals'),cols=['#f6e3a1','#e8607a','#d9a940','#ff9db1','#fff0b0'];
for(var i=0;i<16;i++){var p=document.createElement('span');p.className='pt';
p.style.left=Math.random()*100+'%';p.style.background=cols[i%cols.length];
p.style.setProperty('--dx',(Math.random()*120-60)+'px');
p.style.animationDuration=(9+Math.random()*9)+'s';p.style.animationDelay=(-Math.random()*14)+'s';
p.style.transform='scale('+(.6+Math.random()*.8)+')';box.appendChild(p)}})();

/* envelope */
function openCard(){var env=$('env');if(env.classList.contains('open'))return;env.classList.add('open');
setTimeout(function(){$('intro').classList.add('gone');$('main').classList.add('show')},2100)}
$('env').addEventListener('click',openCard);
$('env').addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openCard()}});

/* countdown: विवाह की तारीख बदलनी हो तो यहाँ बदलें */
var WEDDING=new Date('2027-06-10T21:30:00');
function tick(){var diff=WEDDING-new Date();if(diff<0)diff=0;
var s=Math.floor(diff/1000);$('d').textContent=Math.floor(s/86400);$('h').textContent=Math.floor(s%86400/3600);
$('m').textContent=Math.floor(s%3600/60);$('s').textContent=s%60}
tick();setInterval(tick,1000);

/* demo map button */
$('map').addEventListener('click',function(e){e.preventDefault();toast('Google Maps बटन डेमो में अभी चालू नहीं है')});

/* QR */
if(/^https?:/.test(location.href))$('url').value=location.href.split('#')[0];
function makeQR(){var u=$('url').value.trim();
if(!u){toast('पहले कार्ड का लिंक डालिए');return}
if(typeof QRCode==='undefined'){toast('QR बनाने के लिए इंटरनेट चाहिए');return}
var b=$('qrbox');b.innerHTML='';
new QRCode(b,{text:u,width:200,height:200,colorDark:'#4a0b1a',colorLight:'#fff3dc',correctLevel:QRCode.CorrectLevel.H});
setTimeout(function(){var c=b.querySelector('canvas'),d=$('dl');if(c){d.href=c.toDataURL('image/png');d.style.display='inline-block'}},150)}
$('mk').addEventListener('click',makeQR);
if($('url').value)window.addEventListener('load',makeQR);
