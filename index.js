let username;
document.getElementById('submitBt').onclick=function(){
    username=document.getElementById('text').value;
    document.getElementById('head').textContent=`Hello ${username}`;
}

