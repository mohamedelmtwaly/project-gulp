import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import cookies from "js-cookie";

const ProductCard = ({ product }) => {
  const { t } = useTranslation();
  const currentLanguageCode = cookies.get('i18next');
  const isRTL = currentLanguageCode === 'ar';
  const [quantity, setQuantity] = useState(1);
  const [showQuantitySelector, setShowQuantitySelector] = useState(false);

  const clamp = (n, min = 1, max = 999) => Math.max(min, Math.min(max, n));

  const onInc = () => setQuantity((q) => clamp(q + 1));
  const onDec = () => setQuantity((q) => clamp(q - 1));
  const onChange = (e) => {
    const v = parseInt(e.target.value || "0", 10);
    setQuantity(clamp(isNaN(v) ? 1 : v));
  };

  const sendWhatsAppMessage = () => {
    const productName = product.nameAR || product.name;
    const productPrice = `${product.price.toLocaleString()} ريال`;
    const totalPrice = `${(product.price * quantity).toLocaleString()} ريال`;
    
    const message = `السلام عليكم
عاوز اطلب المنتج ده من موقع فوجي FUJIE:

اسم المنتج: ${productName}
السعر للوحدة: ${productPrice}
الكمية المطلوبة: ${quantity} قطعة
اجمالي السعر: ${totalPrice}
رقم المنتج: ${product.id}

شكرا لكم وبانتظار ردكم`;

    const phoneNumber = "966549561015";
    const encodedMessage = encodeURIComponent(message);
    
    // Debug: Log the phone number and URL
    console.log('Phone Number:', phoneNumber);
    console.log('WhatsApp URL:', `https://wa.me/${phoneNumber}?text=${encodedMessage}`);
    
    // Show confirmation first using window.confirm to fix ESLint error
    // eslint-disable-next-line no-restricted-globals
    const confirmed = window.confirm(isRTL ? 
      'هل تريد إرسال طلبك عبر WhatsApp؟\n\nسيتم فتح WhatsApp مع رسالة طلبك جاهزة.' : 
      'Do you want to send your order via WhatsApp?\n\nWhatsApp will open with your order message ready.'
    );
    
    if (!confirmed) return;
    
    // Create WhatsApp URL - try different formats for better compatibility
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    const whatsappWebUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;
    const whatsappApiUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;
    
    // Detect device type and open accordingly
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    try {
      if (isMobile) {
        // For mobile: try different methods
        // Method 1: Direct app protocol
        window.location.href = `whatsapp://send?phone=${phoneNumber}&text=${encodedMessage}`;
        
        // Method 2: Fallback to wa.me
        setTimeout(() => {
          window.open(whatsappUrl, '_blank');
        }, 1500);
        
        // Method 3: Final fallback to API
        setTimeout(() => {
          window.open(whatsappApiUrl, '_blank');
        }, 3000);
      } else {
        // For desktop: try web first, then API
        window.open(whatsappWebUrl, '_blank');
        
        // Fallback
        setTimeout(() => {
          window.open(whatsappApiUrl, '_blank');
        }, 2000);
      }
    } catch (error) {
      console.error('WhatsApp open error:', error);
      // Final fallback: copy message and show manual instructions
      navigator.clipboard.writeText(message).then(() => {
        // eslint-disable-next-line no-restricted-globals
        window.alert(isRTL ? 
          `تم نسخ الرسالة! 📋\n\nافتح WhatsApp يدوياً وأرسل للرقم:\n+966 54 956 1015\n\nأو الصق الرسالة المنسوخة.` : 
          `Message copied! 📋\n\nOpen WhatsApp manually and send to:\n+966 54 956 1015\n\nOr paste the copied message.`
        );
      });
    }
    
    // Show instructions using window.alert to be consistent
    setTimeout(() => {
      // eslint-disable-next-line no-restricted-globals
      window.alert(isRTL ? 
        'تم فتح WhatsApp! 📱\n\n• تأكد من أن الرسالة ظهرت\n• اضغط زر الإرسال\n• الرقم: +966 54 956 1015' : 
        'WhatsApp opened! 📱\n\n• Make sure the message appeared\n• Press the send button\n• Number: +966 54 956 1015'
      );
    }, 1500);
  };

  const handleOrderNow = (e) => {
    e.preventDefault();
    sendWhatsAppMessage();
  };
  
  return (
    <div className="group bg-white rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden border border-gray-100">
      <div className="relative">
        <img src={product.image} alt={product.name} className="h-56 w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className={`p-5 ${isRTL ? 'text-right' : 'text-left'}`}>
        <h3 className={`text-gray-900 font-semibold text-lg mb-1 ${isRTL ? 'font-cairo' : ''}`}>
          {isRTL ? (product.nameAR || product.name) : (product.nameEN || product.name)}
        </h3>
        <p className={`text-gray-600 text-sm leading-relaxed mb-4 ${isRTL ? 'font-cairo' : ''}`}>
          {isRTL ? (product.descriptionAR || product.description) : (product.descriptionEN || product.description)}
        </p>
        {/* Price */}
        <div className={`mb-4 ${isRTL ? 'text-right' : 'text-left'}`}>
          <span className={`text-gray-900 font-bold text-lg ${isRTL ? 'font-cairo' : ''}`}>
            {isRTL ? `${product.price.toLocaleString()} ريال` : `${product.price.toLocaleString()} SAR`}
          </span>
          {quantity > 1 && (
            <div className={`text-sm text-gray-600 mt-1 ${isRTL ? 'font-cairo' : ''}`}>
              {isRTL ? `الإجمالي: ${(product.price * quantity).toLocaleString()} ريال` : `Total: ${(product.price * quantity).toLocaleString()} SAR`}
            </div>
          )}
        </div>

        {/* Quantity Selector */}
        {showQuantitySelector && (
          <div className={`flex items-center gap-3 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <button
              onClick={onDec}
              className="w-8 h-8 rounded-lg border border-gray-300 hover:bg-gray-100 flex items-center justify-center text-gray-600 font-semibold"
              aria-label="decrease"
            >
              -
            </button>

            <input
              type="number"
              min="1"
              max="999"
              value={quantity}
              onChange={onChange}
              className={`w-16 text-center rounded-lg border border-gray-300 p-1 text-sm ${isRTL ? 'font-cairo' : ''}`}
              aria-label="quantity"
            />

            <button
              onClick={onInc}
              className="w-8 h-8 rounded-lg border border-gray-300 hover:bg-gray-100 flex items-center justify-center text-gray-600 font-semibold"
              aria-label="increase"
            >
              +
            </button>

            <div className={`text-sm text-gray-500 ${isRTL ? 'font-cairo mr-auto' : 'ml-auto'}`}>
              {isRTL ? `${quantity} قطعة` : `${quantity} pieces`}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
          {!showQuantitySelector ? (
            <button
              onClick={() => setShowQuantitySelector(true)}
              className={`flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-semibold transition-all ${isRTL ? 'font-cairo' : ''}`}
            >
              {isRTL ? 'اختر الكمية' : 'Select Quantity'}
            </button>
          ) : (
            <button
              onClick={() => setShowQuantitySelector(false)}
              className={`px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl text-sm transition-all ${isRTL ? 'font-cairo' : ''}`}
            >
              {isRTL ? 'إخفاء' : 'Hide'}
            </button>
          )}
          
          <button
            onClick={handleOrderNow}
            className={`flex-1 px-4 py-2 bg-brandRed hover:bg-red-600 text-white rounded-xl text-sm font-semibold transition-all shadow-medium hover:shadow-strong ${isRTL ? 'font-cairo' : ''}`}
          >
            {isRTL ? 'اطلب الآن' : 'Order Now'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
