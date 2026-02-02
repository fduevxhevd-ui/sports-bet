function getDeviceId() {
  let id = localStorage.getItem("deviceId");
  if (!id) {
    id = "dev-" + Math.random().toString(36).substr(2, 9);
    localStorage.setItem("deviceId", id);
  }
  return id;
}

function login() {
  const g = grade.value;
  const c = class.value;
  const n = number.value;
  const uid = `${g}-${c}-${n}`;
  const deviceId = getDeviceId();

  db.ref("users/" + uid).once("value", snap => {
    if (snap.exists()) {
      if (snap.val().device !== deviceId) {
        alert("다른 기기에서 이미 로그인됨");
        return;
      }
    }

    db.ref("users/" + uid).set({
      grade: g,
      class: c,
      number: n,
      device: deviceId
    });

    location.href = "user.html";
  });
}