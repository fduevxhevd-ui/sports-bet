const list = document.getElementById("list");

db.ref("sports").on("value", snap => {
  list.innerHTML = "";
  snap.forEach(s => {
    const li = document.createElement("li");
    li.innerText = `${s.key} (배당 ${s.val().odds})`;
    list.appendChild(li);
  });
});