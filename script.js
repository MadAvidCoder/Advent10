const firebaseConfig = {
  apiKey: "AIzaSyDSmsCjPbr-DQle7w7tHgJ7zFljv-DkqFY",
  authDomain: "advent10-67b5d.firebaseapp.com",
  databaseURL:
    "https://advent10-67b5d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "advent10-67b5d",
  storageBucket: "advent10-67b5d.firebasestorage.app",
  messagingSenderId: "521337455357",
  appId: "1:521337455357:web:cb39cc03f6c101fddf7494",
};
let counter = 0;
firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("quotes");
notebook.on("child_added", function (snapshot) {
  counter += 1;
  document.getElementById("counter").textContent = counter + " quotes so far!";

  const pre = document.createElement("pre");
  const element = document.createElement("p");
  element.textContent = "“" + snapshot.val().message + "”   ";

  const italel = document.createElement("em");
  const boldel = document.createElement("strong");
  italel.textContent = "-" + snapshot.val().sender;
  boldel.appendChild(italel);
  element.appendChild(boldel);
  pre.appendChild(element);
  document.getElementById("quotes").prepend(pre);
});
