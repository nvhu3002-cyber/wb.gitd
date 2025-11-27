// tạo nhiều trái tim ngẫu nhiên
const numHearts = 30;
for (let i = 0; i < numHearts; i++) {
  const h = document.createElement("div");
  h.classList.add("heart");
  h.style.left = Math.random() * 100 + "vw";
  h.style.animationDelay = Math.random() * 5 + "s";
  h.style.animationDuration = 5 + Math.random() * 5 + "s";
  document.body.appendChild(h);
}

// --- Hiệu ứng gõ chữ ---
let letterText =
  "Kính gửi thầy cô trường Hải Triều,\n\n" +
  "Những ngày đầu tiên khi em bước vào cánh cổng trường tiểu học, các thầy cô là những người đầu tiên đón em với nụ cười ấm áp và sự quan tâm chân thành. Thầy cô đã không chỉ giảng dạy mà còn chăm sóc, dìu dắt từng bước chân non nớt của em trên hành trình khám phá thế giới của tri thức. Với những bài giảng đầy tận tâm và những lời khuyên ân cần của thầy cô đã mở ra cho em một bầu trời mới, đầy màu sắc và kỳ diệu. Nhờ thầy cô, em học được cách trân trọng tri thức, biết sống nhân ái, yêu thương những người xung quanh, và không ngừng nuôi dưỡng những ước mơ đẹp đẽ cho tương lai.\n" +
  "Nhân ngày Nhà giáo Việt Nam 20/11, em viết thư 20/11 ngắn đây để gửi tới thầy cô những câu chúc mừng và sự cảm kích sâu sắc nhất từ tận đáy lòng của em. Em xin chúc các thầy cô luôn khỏe mạnh, ngập tràn niềm vui và mãi giữ được ngọn lửa yêu nghề trong tim. Em chúc thầy cô sẽ mãi là ngọn hải đăng, tiếp tục tỏa sáng và dẫn dắt nhiều thế hệ học sinh trong tương lai.\n" +
  "\n" +
  "Học trò của thầy cô,\nMinh Hoàng";

let index = 0;
let typing;

function typeWriter() {
  const textEl = document.getElementById("text");

  if (index < letterText.length) {
    const char = letterText.charAt(index);
    const span = document.createElement("span");

    span.innerHTML = char === "\n" ? "<br>" : char;
    textEl.appendChild(span);

    // Thêm glow khi vừa xuất hiện
    span.style.textShadow = "0 0 5px #ff6b6b, 0 0 10px #ff4757";

    // Thêm animation delay để mượt
    span.style.animationDelay = index * 0.03 + "s";

    index++;
    typing = setTimeout(typeWriter, 30);
  }
}

function showLetter() {
  const letterBox = document.getElementById("letter");
  letterBox.style.display = "flex";
  letterBox.classList.add("show");

  document.getElementById("text").innerHTML = "";
  index = 0;

  typeWriter();
}

function hideLetter() {
  const letterBox = document.getElementById("letter");
  letterBox.classList.remove("show");
  setTimeout(() => (letterBox.style.display = "none"), 400);
  clearTimeout(typing);
}
