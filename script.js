console.clear();

function reveal() {

    // ❌ Chặn mở lại
    if (localStorage.getItem("hasOpened")) {
        alert("❌ Bạn đã mở quà rồi!");
        return;
    }

    // 🔤 Lấy tên + chuẩn hóa
    let rawName = localStorage.getItem("playerName") || "";
    let name = rawName.trim().toLowerCase();

    // 🎯 2 TÊN TRÚNG GẤU (viết thường, có dấu)
    const specialNames = ["hà", "trâm"];

    // 🎁 Danh sách quà
    const gifts = [
        { name: "Gấu bông", img: "images/gau.png" },
        { name: "Kẹo", img: "images/keo.png", rate: 45 },
        { name: "1.000đ", img: "images/tien.png", rate: 30 },
        { name: "Cái nịt", img: "images/canit.png", rate: 25 }
    ];

    let gift;

    // ✅ Hà & Trâm → GẤU
    if (specialNames.includes(name)) {
        gift = gifts[0];
    } else {
        // 🎲 Random cho người khác
        const others = gifts.slice(1);
        const total = others.reduce((s, g) => s + g.rate, 0);
        let rand = Math.random() * total;
        let current = 0;

        for (let g of others) {
            current += g.rate;
            if (rand < current) {
                gift = g;
                break;
            }
        }
    }

    // ✨ Viết hoa lại tên cho đẹp
    const displayName =
        rawName.charAt(0).toUpperCase() + rawName.slice(1);

    // 🎬 HIỆU ỨNG + HIỂN THỊ
    const circle = document.getElementById("giftCircle");
    const img = document.getElementById("giftImage");
    const icon = document.getElementById("giftIcon");
    const result = document.getElementById("result");
    const toast = document.getElementById("toast");
    const music = document.getElementById("music");

    if (music) {
        music.currentTime = 0;
        music.play();
    }

    circle.classList.remove("shake", "reveal");
    void circle.offsetWidth;

    circle.classList.add("shake");

    setTimeout(() => {
        circle.classList.remove("shake");
        circle.classList.add("reveal");

        icon.style.display = "none";
        img.src = gift.img;
        img.style.display = "block";

        result.innerHTML = `🎉 <b>${displayName}</b> trúng: <b>${gift.name}</b>`;

        toast.classList.add("show");
        setTimeout(() => toast.classList.remove("show"), 5000);

        localStorage.setItem("hasOpened", "true");
    }, 900);
}

// 🧪 RESET TEST (chỉ dùng khi test)
function resetTest() {
    localStorage.clear();
    location.reload();
}
