// Your list of blocked keywords
const blockedKeywords = [
  "ratio",
  "npc",
  "cry harder",
  "men vs women",
  "women vs men",
  "women are",
  "men are",
  "pov:",
  "drama",
  "controversial",
  "redpill",
  "bluepill",
  "breakup",
  "toxic",
  "cancellation",
  "fight",
  "beef",
  "leetcode",
  "bro",
  "bjp",
  "congress",
  "gsoc",
  "shitpost",
  "payout",
  "tpot",
  "100",
  "days",
  "build in public",
  "linkedin",
  "disappeared like he never existed",
  "This never gets old"

];
function isRagebait(text) {
 const lower = text.toLowerCase();
let flag = false;
for (let i = 0; i < blockedKeywords.length; i++) {
  if (lower.includes(blockedKeywords[i])) {
    flag = true;
  }
}
return flag;
}

function processTweet(tweet) {
  if (tweet.dataset.checked) return;
  tweet.dataset.checked = "true";

  const text = tweet.innerText || "";
  if (isRagebait(text)) {
    tweet.style.setProperty("display", "none", "important");
    console.log("Tweet removed:", text.slice(0, 50));
  }
}

const observer = new MutationObserver(() => {
  document.querySelectorAll("article").forEach(tweet => processTweet(tweet));
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});
