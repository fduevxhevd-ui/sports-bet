function addSport() {
  const name = sport.value;
  if (!name) return;

  db.ref("sports/" + name).set({
    odds: 1.5
  });

  alert("종목 추가 완료");
}