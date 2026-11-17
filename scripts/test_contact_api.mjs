async function test() {
  const res = await fetch("https://theseniorlog.uz/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      lang: "uz",
      name: "Ali Valiyev",
      phone: "+998 50 222 22 13",
      comment: "Yangi loyiha bo'yicha konsultatsiya kerak"
    })
  });
  const data = await res.json();
  console.log("Contact API Response:", data);
}
test();
