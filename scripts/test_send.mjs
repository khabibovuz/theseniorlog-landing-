const token = "8962442408:AAG10QQM_6TsaXMYkeofKAPMO10fZjVmeBA";

async function testSend() {
  const cids = [
    "-1004350044165",
    "-10024350044165",
    "-1002350044165"
  ];
  for (const cid of cids) {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: cid,
        message_thread_id: 1,
        text: "🔔 TSL Saytidan test xabari: Bot ulandi!"
      })
    });
    const data = await res.json();
    console.log(`Send to ${cid} (thread 1):`, data);

    const res2 = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: cid,
        text: "🔔 TSL Saytidan test xabari (no thread): Bot ulandi!"
      })
    });
    const data2 = await res2.json();
    console.log(`Send to ${cid} (no thread):`, data2);
  }
}
testSend();
