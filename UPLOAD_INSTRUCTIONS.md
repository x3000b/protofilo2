# تعليمات رفع الموقع إلى GitHub

## الطريقة 1: استخدام GitHub Desktop (الأسهل)

1. قم بتحميل GitHub Desktop من: https://desktop.github.com/
2. قم بتثبيته وتسجيل الدخول
3. افتح GitHub Desktop
4. اضغط على "File" > "Add Local Repository"
5. اختر مجلد المشروع: `c:\Users\dmush\OneDrive\Desktop\my works\mesha`
6. اضغط على "Publish repository"
7. اختر المستودع: `x3000b/protofilo2`
8. اضغط "Publish"

## الطريقة 2: استخدام Git من سطر الأوامر

### تثبيت Git:
1. قم بتحميل Git من: https://git-scm.com/download/win
2. قم بتثبيته مع الإعدادات الافتراضية

### رفع الملفات:
افتح PowerShell أو Command Prompt في مجلد المشروع وقم بتنفيذ:

```bash
cd "c:\Users\dmush\OneDrive\Desktop\my works\mesha"
git init
git add .
git commit -m "Initial commit - Portfolio website"
git branch -M main
git remote add origin https://github.com/x3000b/protofilo2.git
git push -u origin main
```

## الطريقة 3: استخدام واجهة GitHub على الويب

1. افتح المستودع: https://github.com/x3000b/protofilo2
2. اضغط على "uploading an existing file"
3. اسحب وأفلت جميع الملفات من مجلد المشروع
4. اكتب رسالة commit مثل "Initial commit"
5. اضغط "Commit changes"

---

# Upload Instructions to GitHub

## Method 1: Using GitHub Desktop (Easiest)

1. Download GitHub Desktop from: https://desktop.github.com/
2. Install and sign in
3. Open GitHub Desktop
4. Click "File" > "Add Local Repository"
5. Select project folder: `c:\Users\dmush\OneDrive\Desktop\my works\mesha`
6. Click "Publish repository"
7. Select repository: `x3000b/protofilo2`
8. Click "Publish"

## Method 2: Using Git Command Line

### Install Git:
1. Download Git from: https://git-scm.com/download/win
2. Install with default settings

### Upload Files:
Open PowerShell or Command Prompt in the project folder and run:

```bash
cd "c:\Users\dmush\OneDrive\Desktop\my works\mesha"
git init
git add .
git commit -m "Initial commit - Portfolio website"
git branch -M main
git remote add origin https://github.com/x3000b/protofilo2.git
git push -u origin main
```

## Method 3: Using GitHub Web Interface

1. Open repository: https://github.com/x3000b/protofilo2
2. Click "uploading an existing file"
3. Drag and drop all files from project folder
4. Write commit message like "Initial commit"
5. Click "Commit changes"

