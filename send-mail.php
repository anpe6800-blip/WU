<?php

// Mottagaradress – ändra till Watts Ups bokningsadress
$recipient = "anders@wattsup.se";

// Kontrollera att formuläret skickats med POST
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    exit("Otillåten förfrågan.");
}

// Enkel spamkontroll
if (!empty($_POST["website"])) {
    exit("Tack!");
}

// Hämta och kontrollera formulärfält
$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$message = trim($_POST["message"] ?? "");

if ($name === "" || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === "") {
    http_response_code(400);
    exit("Kontrollera att namn, e-post och meddelande är korrekt ifyllda.");
}

// Skydda mot oväntat långa värden
if (strlen($name) > 150 || strlen($email) > 254 ||
    strlen($phone) > 50 || strlen($message) > 10000) {
    http_response_code(400);
    exit("Meddelandet är för långt.");
}

// Bygg e-postmeddelandet
$subject = "Ny bokningsförfrågan";

$body =
    "Ny förfrågan från hemsidan\n\n" .
    "Namn: $name\n" .
    "E-post: $email\n" .
    
    "Meddelande:\n$message\n";

// Avsändaradress på den egna domänen
$from = "anders@wattsup.se";

// Ange avsändare och svara-till-adress
$headers = [
    "From: Watts Up hemsida <$from>",
    "Reply-To: $email",
    "Content-Type: text/plain; charset=UTF-8"
];

// Skicka e-post
if (mail($recipient, $subject, $body, implode("\r\n", $headers))) {
    header("Location: tack.html");
    exit;
} else {
    http_response_code(500);
    exit("Meddelandet kunde inte skickas. Försök igen senare.");
}
?>