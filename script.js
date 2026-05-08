function hitung(){

  let v = document.getElementById("v").value;
  let i = document.getElementById("i").value;
  let r = document.getElementById("r").value;

  if(v == ""){
    v = i * r;
  }

  else if(i == ""){
    i = v / r;
  }

  else if(r == ""){
    r = v / i;
  }

  else{
    alert("Kosongkan satu nilai");
    return;
  }

  document.getElementById("hv").innerHTML = v;

  document.getElementById("hi").innerHTML = i;

  document.getElementById("hr").innerHTML = r;
}