function prepareRat(photo) {
 if (photo.dataset.ratReady) return;
 photo.dataset.ratReady = 'true';
 photo.classList.add('rat-photo');
 let viewport = photo.parentElement;
 if (viewport.tagName !== 'PICTURE') {
  const wrapper = document.createElement('div');
  photo.before(wrapper);
  wrapper.append(photo);
  viewport = wrapper;
 }
 viewport.classList.add('rat-photo-viewport');
 const question = photo.closest('.question-tab');
 if (question) question.classList.add('has-rat-photo');
 function fitPhoto() {
  if (!photo.naturalWidth || !photo.naturalHeight) return;
  if (matchMedia('(pointer: coarse), (max-width: 768px)').matches) {
   requestAnimationFrame(() => {
    viewport.scrollLeft = Math.max(0, (viewport.scrollWidth - viewport.clientWidth) / 2);
   });
  }
 }
 if (photo.complete) fitPhoto();
 else photo.addEventListener('load', fitPhoto, { once: true });
}
function scanRats() {
 document.querySelectorAll('img').forEach(photo => {
  if (/\/(bigrat(?:z|_full)?|perfect|printer1(?:bigger)?|ratequality|ratrights|team_bigrat)\.(png|jpg|webp|jxl)(?:[?#]|$)/i.test(photo.src)) prepareRat(photo);
 });
}
scanRats();
new MutationObserver(scanRats).observe(document.body, { childList: true, subtree: true });
