// Basic product catalog for the elevator store
// Categories: elevators, spare_parts, services

import gearless_img from '../images/Elevators/gearless_img_option_01.jpg';
import panorama_img from '../images/Elevators/panorama_img_option_02.jpg';
import gearbox_img from '../images/Elevators/gearbox_img.png';
import maintenance_img from '../images/OurServices/maintenance_option_01.jpg';
import buttons_img from '../images/OurDesigns/Buttons/touch_button.jpg';

export const PRODUCTS = [
  {
    id: 'elev-gearless-01',
    category: 'elevators',
    nameEN: 'Gearless Elevator',
    nameAR: 'مصعد بدون تروس',
    descriptionEN: 'Energy-efficient, low-noise gearless traction elevator ideal for modern buildings.',
    descriptionAR: 'مصعد جر بدون تروس موفر للطاقة وقليل الضوضاء، مثالي للمباني الحديثة.',
    price: 24999,
    image: gearless_img,
    // Keep backward compatibility
    name: 'Gearless Elevator',
    description: 'Energy-efficient, low-noise gearless traction elevator ideal for modern buildings.',
  },
  {
    id: 'elev-panorama-01',
    category: 'elevators',
    nameEN: 'Panorama Elevator',
    nameAR: 'مصعد بانوراما',
    descriptionEN: 'Panoramic cabin with glass walls, combining aesthetics and performance.',
    descriptionAR: 'كابينة بانورامية بجدران زجاجية، تجمع بين الجمال والأداء.',
    price: 32999,
    image: panorama_img,
    // Keep backward compatibility
    name: 'Panorama Elevator',
    description: 'Panoramic cabin with glass walls, combining aesthetics and performance.',
  },
  {
    id: 'elev-gearbox-01',
    category: 'elevators',
    nameEN: 'Gearbox Elevator',
    nameAR: 'مصعد بصندوق تروس',
    descriptionEN: 'Reliable traction with easy maintenance, great value for residential buildings.',
    descriptionAR: 'جر موثوق مع صيانة سهلة، قيمة ممتازة للمباني السكنية.',
    price: 19999,
    image: gearbox_img,
    // Keep backward compatibility
    name: 'Gearbox Elevator',
    description: 'Reliable traction with easy maintenance, great value for residential buildings.',
  },
  {
    id: 'part-buttons-01',
    category: 'spare_parts',
    nameEN: 'Touch Buttons Set',
    nameAR: 'مجموعة أزرار لمسية',
    descriptionEN: 'Durable, illuminated touch button panel set for cabins and landings.',
    descriptionAR: 'مجموعة لوحة أزرار لمسية متينة ومضيئة للكابينات والأدوار.',
    price: 499,
    image: buttons_img,
    // Keep backward compatibility
    name: 'Touch Buttons Set',
    description: 'Durable, illuminated touch button panel set for cabins and landings.',
  },
  {
    id: 'service-maintenance-01',
    category: 'services',
    nameEN: 'Annual Maintenance Plan',
    nameAR: 'خطة الصيانة السنوية',
    descriptionEN: '12-month preventive maintenance plan with priority support and safety checks.',
    descriptionAR: 'خطة صيانة وقائية لمدة 12 شهراً مع دعم أولوية وفحوصات أمان.',
    price: 899,
    image: maintenance_img,
    // Keep backward compatibility
    name: 'Annual Maintenance Plan',
    description: '12-month preventive maintenance plan with priority support and safety checks.',
  },
];
