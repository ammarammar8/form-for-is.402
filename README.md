# فورم تسجيل البيانات

![شكل الفورم](screenshot.png)

البنود: الاسم بالكامل (مطلوب)، رقم الموبايل (مطلوب)، الإيميل، تاريخ الميلاد، النوع، العنوان، ملاحظات.

## ربطه بـ Google Sheets
1. اعمل Google Sheet جديد. في أول صف اكتب: الوقت، الاسم، الموبايل، الإيميل، تاريخ الميلاد، النوع، العنوان، ملاحظات.
2. من Extensions ثم Apps Script، الصق محتوى `Code.gs` واحفظ.
3. من Deploy ثم New deployment، اختار Web app. خلي Execute as: Me، و Who has access: Anyone.
4. انسخ اللينك وحطه في `SCRIPT_URL` جوه `index.html`.

## الرفع على GitHub Pages
1. اعمل repository وارفع `index.html` و `README.md` و `screenshot.png`.
2. من Settings ثم Pages، اختار Deploy from a branch ثم `main` و `/ (root)`.

ملاحظة: أي حد معاه اللينك يقدر يبعت تسجيل. خلي الـ Sheet نفسه خاص بيك.
