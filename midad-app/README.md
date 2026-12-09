# مداد . كلمات — المصدر

مصدر تطبيق مداد . كلمات (React + Vite). النسخة المبنية موجودة في مجلد `../midad/`
ومنشورة على https://vga-games.github.io/midad/

التطبيق يعمل بالكامل في المتصفح: القراءة بالأصوات تتصل بـ Gemini مباشرة
بمفتاح كل زائر، ويُحفظ المفتاح في متصفحه فقط (`src/utils/apiKey.ts`).
منطق الأصوات منقول من خادم AI Studio الأصلي إلى `src/utils/geminiTts.ts`.

## التعديل وإعادة النشر

```bash
cd midad-app
npm install
npm run dev      # تجربة محلية
npm run build    # يبني إلى ../midad/ — ارفع التغييرات بعدها
```
