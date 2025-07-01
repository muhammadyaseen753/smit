const srroller = document.querySelectorAll('.food-item');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  myAnimation();
}
function myAnimation() {
    srroller.forEach((_notfooditem) => {
        _notfooditem.setAttribute("data-animated", true);
    });
}
    
