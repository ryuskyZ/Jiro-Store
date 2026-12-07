function cek(){
  const ID = document.getElementById("ID").value;
  const SID = document.getElementById("SID").value;
  const API =`https://cek-username.onrender.com/game/mobilelegends?uid=${ID}&zone=${SID}`;
   fetch(API)
    .then(response => response.json())
    .then(data => {
      document.getElementById("nameingame").innerHTML= data.data;
    })
    .catch(error => {
      console.log(error);
    });
}