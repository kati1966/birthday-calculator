function show() {
  // دریافت ورودی‌ها (شمسی)
  const jy = parseInt(document.getElementById("input_year").value);
  const jm = parseInt(document.getElementById("input_month").value);
  const jd = parseInt(document.getElementById("input_day").value);

  // اعتبارسنجی اولیه
  if (!jy || !jm || !jd || jy < 1 || jm < 1 || jm > 12 || jd < 1 || jd > 31) {
    alert("لطفاً تاریخ شمسی معتبری وارد کنید (مثلاً: سال ۱۳۸۰، ماه ۵، روز ۱۲).");
    return;
  }

  try {
    // تبدیل شمسی به میلادی
    const gregorian = jalaali.toGregorian(jy, jm, jd);
    const birthDate = new Date(gregorian.gy, gregorian.gm - 1, gregorian.gd);

    // تاریخ امروز (دقیقاً همین لحظه)
    const now = new Date();

    // اعتبارسنجی تاریخ تولد
    if (birthDate > now) {
      alert("تاریخ تولد نمی‌تواند در آینده باشد!");
      return;
    }

    // تفاوت به میلی‌ثانیه → تبدیل به ثانیه
    const diffMs = now - birthDate;
    const seconds = Math.floor(diffMs / 1000);

    // --- محاسبهٔ دقیق سال/ماه/روز ---
    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthLastDay;
    }
    if (months < 0) {
      years--;
      months += 12;
    }

    // --- نمایش نتایج ---
    document.getElementById("years").innerText = years;
    document.getElementById("months").innerText = months;
    document.getElementById("days").innerText = days;
    document.getElementById("sec").innerText = seconds.toLocaleString('fa-IR');

    // ✨ افکت طلایی شدن دایره
    const circle = document.querySelector('.circle');
    circle.style.backgroundColor = '#FFD700'; // طلایی
    setTimeout(() => {
      circle.style.backgroundColor = '#7e4ff6';
    }, 800);

    // --- تشخیص و نمایش پیام تولد ---
    const todayJ = jalaali.toJalaali(now.getFullYear(), now.getMonth() + 1, now.getDate());
    const isBirthday = (todayJ.jm === jm && todayJ.jd === jd);

    // حذف پیام قبلی (اگر وجود داشت)
    const oldMsg = document.getElementById('birthday-message');
    if (oldMsg) oldMsg.remove();

    // نمایش پیام جدید در صورت تولد
    if (isBirthday) {
      const msg = document.createElement('div');
      msg.id = 'birthday-message';
      msg.style.cssText = `
        margin-top: 20px;
        padding: 14px 24px;
        background: linear-gradient(135deg, #ff9a9e, #fad0c4);
        border-radius: 14px;
        font-family: 'Titr', 'Nazanin', 'Tahoma', sans-serif;
        font-size: 24px;
        font-weight: bold;
        color: #5d003e;
        text-align: center;
        line-height: 1.4;
        box-shadow: 0 4px 15px rgba(221, 198, 230, 0.6);
        animation: pulse 1.8s infinite, fadeIn 0.7s;
      `;
      msg.innerHTML = '🎉 تبریک! امروز روز تولدت هست! 🎂<br>به جوانی و سلامتی ابدی!';
      document.querySelector('.card1').appendChild(msg);
    }

  } catch (e) {
    console.error("خطا در تبدیل تاریخ:", e);
    alert("تاریخ واردشده نامعتبر است. لطفاً دوباره بررسی کنید.");
  }
}