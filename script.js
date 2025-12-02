const fixedResults = ["草蝦", "干貝", "鱸魚"];

const options = [
  "龍蝦",
  "干貝",
  "蝦子",
  "iPhone",
  "飲料券",
  "草蝦",
  "鱸魚"
];

const anglePerSlice = 360 / options.length;

function getAngleForOption(opt) {
  const index = options.indexOf(opt);
  return index * anglePerSlice + anglePerSlice / 2;
}

function spin() {
  const wheel = document.getElementById("wheel");

  const result = fixedResults[Math.floor(Math.random() * fixedResults.length)];

  const finalAngle = 360 * 5 + (360 - getAngleForOption(result));

  wheel.style.transform = `rotate(${finalAngle}deg)`;

  setTimeout(() => {
    alert("🎉 恭喜抽到：" + result + "！");
  }, 4200);
}