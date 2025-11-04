# 🚀 دليل الإعداد والتشغيل - Real Estate Platform

## ✅ ما تم إنجازه في المستوى الأول

### 1. Redux Slices الجديدة ✅
تم إنشاء 3 slices جديدة:
- **dealSlice.js** - إدارة الصفقات والعروض
- **contractSlice.js** - إدارة العقود
- **paymentSlice.js** - إدارة المدفوعات

### 2. صفحة Deals ✅
- عرض جميع الصفقات (Buyer & Seller)
- فلترة حسب الحالة (Pending, Accepted, Rejected)
- نظام محادثات بين Buyer و Seller
- قبول/رفض العروض للـ Sellers

### 3. ربط صفحة Profile ✅
- ربط صفحة Profile مع Redux
- جلب بيانات المستخدم من الـ API
- عرض الصفقات والعقود والمدفوعات

### 4. بيانات اختبارية ✅
تم إنشاء ملف `seedData.js` مع:
- 6 مستخدمين (2 buyers, 2 sellers, 2 developers)
- 4 عقارات للبائعين
- 2 مشاريع للمطورين
- 3 صفقات (pending, accepted, rejected)
- 1 عقد نشط
- 1 دفعة منجزة

---

## 📋 حسابات الاختبار

| الدور | البريد الإلكتروني | كلمة المرور |
|------|-------------------|-------------|
| Buyer 1 | buyer1@test.com | 123456 |
| Buyer 2 | buyer2@test.com | 123456 |
| Seller 1 | seller1@test.com | 123456 |
| Seller 2 | seller2@test.com | 123456 |
| Developer 1 | developer1@test.com | 123456 |
| Developer 2 | developer2@test.com | 123456 |

---

## 🔧 خطوات التشغيل

### 1. Backend (Server)

```bash
# الانتقال لمجلد Server
cd server

# تثبيت المكتبات (إذا لم تكن مثبتة)
npm install

# تشغيل البيانات الاختبارية (اختياري - تم التشغيل بالفعل)
npm run seed

# تشغيل السيرفر
npm start
# أو للتطوير
npm run dev
```

السيرفر سيعمل على: `http://localhost:5000`

### 2. Frontend

```bash
# الانتقال لمجلد المشروع
cd final-project-main

# تثبيت المكتبات
npm install

# تشغيل المشروع
npm run dev
```

المشروع سيعمل على: `http://localhost:3000` (أو حسب الـ port المتاح)

---

## 🧪 اختبار الميزات الجديدة

### 1. تسجيل الدخول
```
- افتح الموقع
- اذهب لصفحة Login
- استخدم أي حساب من الحسابات الاختبارية
```

### 2. عرض الصفقات
```
- سجل دخول كـ buyer1@test.com أو seller1@test.com
- اذهب إلى: /deals
- ستجد الصفقات المتاحة مع إمكانية:
  * عرض التفاصيل
  * إرسال رسائل
  * قبول/رفض العروض (للـ Sellers فقط)
```

### 3. صفحة Profile
```
- اذهب إلى: /profile
- ستجد:
  * معلومات المستخدم
  * الصفقات الخاصة بك
  * العقود
  * المدفوعات
```

---

## 📊 هيكل قاعدة البيانات

### Users (6 مستخدمين)
- 2 Buyers
- 2 Sellers  
- 2 Real Estate Developers

### Properties (6 عقارات)
- 4 عقارات عادية (من الـ Sellers)
- 2 مشاريع (من الـ Developers)

### Deals (3 صفقات)
1. **Pending** - عرض على Luxury Villa (5.3M)
2. **Accepted** - عرض على Modern Apartment (3.2M)
3. **Rejected** - عرض على Spacious Villa (4.5M)

### Contracts (1 عقد)
- عقد نشط للصفقة المقبولة
- خطة دفع من 3 أقساط
- القسط الأول مدفوع

### Payments (1 دفعة)
- دفعة ناجحة بقيمة 1M
- طريقة الدفع: Visa

---

## 🎯 الميزات المتاحة الآن

### ✅ Backend
- [x] User Authentication (JWT)
- [x] Properties CRUD
- [x] Deals Management
- [x] Contracts System
- [x] Payments Tracking
- [x] File Upload (Images)
- [x] Role-based Authorization

### ✅ Frontend
- [x] Login/Register
- [x] Properties Listing
- [x] Property Details
- [x] Seller Dashboard
- [x] Developer Dashboard
- [x] Marketplace
- [x] **Deals Page (جديد)**
- [x] **Profile Page (محدث)**
- [x] Redux State Management

---

## 🔄 Redux Store Structure

```javascript
{
  authReducer: {
    user: {...},
    token: "..."
  },
  propertiesReducer: {
    properties: [...],
    sellerProperties: [...],
    developerProperties: [...]
  },
  usersReducer: {
    users: [...]
  },
  dealsReducer: {        // ✅ جديد
    deals: [...],
    currentDeal: {...},
    loading: false
  },
  contractsReducer: {    // ✅ جديد
    contracts: [...],
    currentContract: {...},
    loading: false
  },
  paymentsReducer: {     // ✅ جديد
    payments: [...],
    currentPayment: {...},
    loading: false
  }
}
```

---

## 📍 Routes الجديدة

### Frontend Routes
```javascript
/deals          // صفحة الصفقات (جديد)
/contracts      // صفحة العقود (قريباً)
/payments       // صفحة المدفوعات (قريباً)
/profile        // صفحة المستخدم (محدثة)
```

### Backend API Routes
```javascript
// Deals
POST   /deals/deals                    // إنشاء صفقة جديدة
GET    /deals/deals/user/:userId       // جلب صفقات المستخدم
GET    /deals/deals/:id                // جلب صفقة محددة
POST   /deals/deals/:id/messages       // إرسال رسالة
PATCH  /deals/deals/:id/status         // تحديث حالة الصفقة

// Contracts
POST   /contracts/contracts            // إنشاء عقد
GET    /contracts/contracts/user/:id   // جلب عقود المستخدم
POST   /contracts/contracts/:id/sign   // توقيع العقد
PATCH  /contracts/contracts/:id/...    // تحديث خطة الدفع

// Payments
POST   /payments/payments              // إنشاء دفعة
GET    /payments/payments              // جلب دفعات المستخدم
PATCH  /payments/payments/:id/status   // تحديث حالة الدفعة
```

---

## 🐛 التصحيحات والتحسينات

### ✅ تم الإصلاح
- إضافة Redux Slices الناقصة
- ربط صفحة Profile مع الـ API
- إضافة صفحة Deals كاملة
- إنشاء بيانات اختبارية شاملة

### 🔄 قيد العمل (المستوى الثاني)
- صفحة Contracts كاملة
- صفحة Payments كاملة
- نظام الإشعارات
- Forgot Password
- Email Verification

---

## 📝 ملاحظات مهمة

1. **البيانات الاختبارية**
   - تم إضافتها بنجاح ✅
   - يمكن إعادة تشغيل الـ seed بأمان (يحذف البيانات القديمة)

2. **الصور**
   - الصور الحالية من Unsplash (للاختبار)
   - يمكن رفع صور حقيقية عبر الـ Upload

3. **الأمان**
   - جميع الباسوردات مشفرة بـ bcrypt
   - JWT tokens للمصادقة
   - Role-based authorization

4. **قاعدة البيانات**
   - MongoDB Atlas (سحابي)
   - الاتصال من ملف .env

---

## 🚀 الخطوات القادمة

### المرحلة القادمة (المستوى الثاني)
1. إنشاء صفحة Contracts كاملة
2. إنشاء صفحة Payments كاملة
3. إضافة نظام Notifications
4. إضافة Forgot Password
5. إضافة Email Verification
6. نظام المفضلة (Favorites)

### التحسينات المستقبلية
- Chat System في الوقت الفعلي (Socket.io)
- Google Maps Integration
- Payment Gateway Integration (Fawry, Paymob)
- Image Optimization
- Testing (Unit + Integration)
- API Documentation (Swagger)

---

## 📞 الدعم

إذا واجهت أي مشاكل:
1. تأكد من تشغيل الـ Server أولاً
2. تأكد من ملف .env موجود وصحيح
3. تحقق من Console للأخطاء
4. تأكد من تثبيت جميع المكتبات

---

**تم التحديث:** 4 نوفمبر 2025  
**الإصدار:** 1.0.0  
**الحالة:** المستوى الأول مكتمل ✅
