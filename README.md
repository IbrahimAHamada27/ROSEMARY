# موقع مطعم روزماري (ROSEMARY)

موقع مطعم روزماري للأكل البيتي والمشويات: الرئيسية، المنيو الكامل، تفاصيل كل صنف، عن المطعم، الفروع، وتواصل معنا.
الموقع منشور على [rosemaryeg.com](https://www.rosemaryeg.com).

## التقنيات

- Angular 22 (standalone components، والصفحات بتتحمل lazy)
- SCSS + TypeScript
- Vitest للتيستات
- النشر على Vercel (`vercel.json`)

## التشغيل محلياً

```bash
npm ci        # تثبيت الحزم
npm start     # يفتح على http://localhost:4200
npm run build # نسخة الإنتاج في dist/rosemary-kitchen/browser
npm test      # التيستات
```

## أماكن التعديل المهمة

| عايز تعدل | الملف |
| --- | --- |
| الأصناف والأسعار والأقسام | `src/app/core/data/menu.data.ts` |
| الفروع والتليفونات والسوشيال | `src/app/core/data/restaurant.data.ts` |
| الصفحات | `src/app/pages/` |
| الهيدر والفوتر وكارت المنتج | `src/app/shared/components/` |
| عنوان الموقع ووصفه لجوجل والأيقونات | `src/index.html`، `public/site.webmanifest` |
| SEO | `public/sitemap.xml`، `public/robots.txt`، `public/llms.txt` |

## الصور

صور الموقع في `public/images/brand/` بصيغة WebP عشان الموقع يفتح أسرع.
صورة `full-logo-cream.jpg` متسابة JPG لأنها صورة المعاينة لما اللينك يتبعت على واتساب وفيسبوك.
أيقونات الموقع (favicon) في `public/` مباشرة.
