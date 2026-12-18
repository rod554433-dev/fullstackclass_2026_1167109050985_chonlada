
// ข้อความต้อนรับ
window.onload = function() {
    console.log("Welcome to My Profile!");
};

// ปุ่มทักทาย
function sayHello() {
    alert("สวัสดีค่ะ ยินดีที่ได้รู้จักนะคะ 💜");
}

// แสดงวันและเวลาปัจจุบัน
function showDateTime() {
    let now = new Date();

    document.getElementById("datetime").innerHTML =
        now.toLocaleString("th-TH");
}

setInterval(showDateTime, 1000);

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let subject = document.getElementById("subject").value.trim();
        let message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || subject === "" || message === "") {
            alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
        } else {
            alert("ส่งข้อความเสร็จสิ้น");
            contactForm.reset();
        }
    });
}

