$(document).on("pagecreate", "#loginPage", function(){

$("#loginBtn").click(function(){

var username = $("#username").val();
var password = $("#password").val();

if(username == "" || password == "")
{
$("#popupMsg").popup("open");
}
else
{
$.mobile.changePage("#homePage");
}

});

});