
(function () {
  // Ladda Facebooks JavaScript SDK
  if (document.getElementById("facebook-jssdk")) {
    return;
  }

  var js = document.createElement("script");

  js.id = "facebook-jssdk";
  js.src =
    "https://connect.facebook.net/sv_SE/sdk.js#xfbml=1&version=v26.0";

  js.async = true;
  js.defer = true;

  document.body.appendChild(js);
})();
