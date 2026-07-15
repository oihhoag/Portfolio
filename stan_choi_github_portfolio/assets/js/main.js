
function openProject(id){
  document.getElementById('home').style.display='none';
  document.querySelectorAll('.detail').forEach(el=>el.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0,0);
}
function goHome(){
  document.querySelectorAll('.detail').forEach(el=>el.classList.remove('active'));
  document.getElementById('home').style.display='block';
  window.scrollTo(0,0);
}
