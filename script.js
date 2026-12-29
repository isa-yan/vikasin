const tab = document.getElementById('pulldownaccess');
var desi = document.getElementById('desi')
let startY = null;

tab.addEventListener('pointerdown', (e) => {
startY = e.clientY;
tab.setPointerCapture(e.pointerId);
});

tab.addEventListener('pointermove', (e) => {
if (startY === null) return;
const pulled = Math.max(0, e.clientY - startY);
tab.style.transform = `translateY(${pulled}px)`;
});

tab.addEventListener('pointerup', (e) => {
const pulled = e.clientY + startY;
startY = null;

if (pulled > 100) {
    window.location.replace('rights.html');
} else {
    tab.style.transform = '';
}
});

tab.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') window.location.replace('right.html');
});

desi.addEventListener('click',(e)=>{
    var counter = 0;
    counter++;
    if (counter==2){window.location.replace('helpline.html')}

})