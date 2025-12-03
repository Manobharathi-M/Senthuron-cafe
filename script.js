function orderNow() {
  alert("Online ordering coming soon!");
}

document.querySelectorAll('.order-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    alert("Thanks for choosing Senthuron Café! 🍽️");
  });
});
