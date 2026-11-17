const token = "8962442408:AAG10QQM_6TsaXMYkeofKAPMO10fZjVmeBA";

async function main() {
  const meRes = await fetch(`https://api.telegram.org/bot${token}/getMe`);
  const me = await meRes.json();
  console.log("getMe:", me);

  const updRes = await fetch(`https://api.telegram.org/bot${token}/getUpdates`);
  const upd = await updRes.json();
  console.log("getUpdates count:", upd.result ? upd.result.length : 0);
  console.log("getUpdates:", JSON.stringify(upd, null, 2));

  // Let's test candidate chat IDs based on link https://t.me/c/4350044165/1
  // Supergroup IDs in Telegram are -100xxxxxxxxxx:
  const candidateIds = [
    "-1004350044165",
    "-1002350044165",
    "-4350044165"
  ];

  for (const cid of candidateIds) {
    try {
      const chatRes = await fetch(`https://api.telegram.org/bot${token}/getChat?chat_id=${cid}`);
      const chatData = await chatRes.json();
      console.log(`Checking chat ${cid}:`, chatData);
    } catch (e) {
      console.log(`Error checking ${cid}:`, e.message);
    }
  }
}

main();
