// Add only approved promotional PDF paths here, never complete books.
const giftFiles=[];
const gift=document.querySelector('#gift'), envelope=document.querySelector('#envelope'), result=document.querySelector('#gift-result'), download=document.querySelector('#gift-download'), statusText=document.querySelector('#gift-status');
let remaining=[];
function resetGift(){envelope.classList.remove('open');result.hidden=true;document.querySelector('#open-gift').hidden=false;download.hidden=true;}
function openGift(){if(!result.hidden)return;envelope.classList.add('open');result.hidden=false;document.querySelector('#open-gift').hidden=true;if(!remaining.length)remaining=[...giftFiles];if(remaining.length){const file=remaining.splice(Math.floor(Math.random()*remaining.length),1)[0];download.href=file;download.hidden=false;statusText.textContent='Free printable PDF · A4';}else{statusText.textContent='Preview only — the free illustration will be available soon.';}}
envelope.onclick=openGift;document.querySelector('#open-gift').onclick=openGift;document.querySelector('#another-gift').onclick=resetGift;
const originalPopup=popup;popup=function(kind){originalPopup(kind);const sample=kind==='sample';gift.hidden=!sample;document.querySelector('#pop-title').hidden=sample;document.querySelector('#pop-text').hidden=sample;document.querySelector('.windowbody > a').hidden=sample;if(sample)resetGift();};
