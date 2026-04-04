-- =============================================================================
-- Seed Data for visualtech.store
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Wilayas (all 58 Algerian provinces)
-- -----------------------------------------------------------------------------
INSERT INTO wilayas (code, name_fr, name_ar, shipping_rate_dzd) VALUES
  ('01', 'Adrar',             'أدرار',          1400),
  ('02', 'Chlef',             'الشلف',           700),
  ('03', 'Laghouat',          'الأغواط',         900),
  ('04', 'Oum El Bouaghi',    'أم البواقي',      750),
  ('05', 'Batna',             'باتنة',           800),
  ('06', 'Béjaïa',            'بجاية',           650),
  ('07', 'Biskra',            'بسكرة',           950),
  ('08', 'Béchar',            'بشار',           1300),
  ('09', 'Blida',             'البليدة',         450),
  ('10', 'Bouira',            'البويرة',         550),
  ('11', 'Tamanrasset',       'تمنراست',        1500),
  ('12', 'Tébessa',           'تبسة',            850),
  ('13', 'Tlemcen',           'تلمسان',          900),
  ('14', 'Tiaret',            'تيارت',           800),
  ('15', 'Tizi Ouzou',        'تيزي وزو',        600),
  ('16', 'Alger',             'الجزائر',         400),
  ('17', 'Djelfa',            'الجلفة',          850),
  ('18', 'Jijel',             'جيجل',            700),
  ('19', 'Sétif',             'سطيف',            650),
  ('20', 'Saïda',             'سعيدة',           850),
  ('21', 'Skikda',            'سكيكدة',          750),
  ('22', 'Sidi Bel Abbès',    'سيدي بلعباس',     850),
  ('23', 'Annaba',            'عنابة',           800),
  ('24', 'Guelma',            'قالمة',           800),
  ('25', 'Constantine',       'قسنطينة',         700),
  ('26', 'Médéa',             'المدية',          550),
  ('27', 'Mostaganem',        'مستغانم',         800),
  ('28', 'M''Sila',           'المسيلة',         800),
  ('29', 'Mascara',           'معسكر',           850),
  ('30', 'Ouargla',           'ورقلة',          1100),
  ('31', 'Oran',              'وهران',           750),
  ('32', 'El Bayadh',         'البيض',          1000),
  ('33', 'Illizi',            'إليزي',          1500),
  ('34', 'Bordj Bou Arréridj','برج بوعريريج',    700),
  ('35', 'Boumerdès',         'بومرداس',         450),
  ('36', 'El Tarf',           'الطارف',          800),
  ('37', 'Tindouf',           'تندوف',          1500),
  ('38', 'Tissemsilt',        'تيسمسيلت',        800),
  ('39', 'El Oued',           'الوادي',         1050),
  ('40', 'Khenchela',         'خنشلة',           800),
  ('41', 'Souk Ahras',        'سوق أهراس',       800),
  ('42', 'Tipaza',            'تيبازة',          500),
  ('43', 'Mila',              'ميلة',            750),
  ('44', 'Aïn Defla',         'عين الدفلى',      600),
  ('45', 'Naâma',             'النعامة',        1050),
  ('46', 'Aïn Témouchent',    'عين تموشنت',      850),
  ('47', 'Ghardaïa',          'غرداية',         1100),
  ('48', 'Relizane',          'غليزان',          800),
  ('49', 'Timimoun',          'تيميمون',        1400),
  ('50', 'Bordj Badji Mokhtar','برج باجي مختار', 1500),
  ('51', 'Ouled Djellal',     'أولاد جلال',     1050),
  ('52', 'Béni Abbès',        'بني عباس',       1400),
  ('53', 'In Salah',          'عين صالح',       1500),
  ('54', 'In Guezzam',        'عين قزام',       1500),
  ('55', 'Touggourt',         'تقرت',           1100),
  ('56', 'Djanet',            'جانت',           1500),
  ('57', 'El M''Ghair',       'المغير',         1050),
  ('58', 'El Meniaa',         'المنيعة',        1200);

-- -----------------------------------------------------------------------------
-- Categories
-- -----------------------------------------------------------------------------
INSERT INTO categories (name, slug, sort_order) VALUES
  ('Lighting',      'lighting',      1),
  ('Modifiers',     'modifiers',     2),
  ('Grip & Support','grip-support',  3),
  ('Audio',         'audio',         4);

-- -----------------------------------------------------------------------------
-- Sample Products
-- -----------------------------------------------------------------------------

-- Product 1: LED Panel (Lighting)
INSERT INTO products (name, slug, description, price_dzd, category_id, specs, images, stock_quantity, is_active)
SELECT
  'LED Panel Pro 150W',
  'led-panel-pro-150w',
  'Professional bi-color LED panel with high CRI for studio and on-location photography and videography. Features stepless dimming and accurate color rendering.',
  35000,
  c.id,
  '{"Wattage": "150W", "Color Temperature": "3200K-5600K", "CRI": "95+", "Luminance": "15000 lux @ 1m", "Dimming": "0-100% stepless", "Power Input": "AC 100-240V", "Dimensions": "40 x 30 x 5 cm", "Weight": "2.8 kg"}'::jsonb,
  '{}',
  10,
  true
FROM categories c WHERE c.slug = 'lighting';

-- Product 2: Softbox 90x60cm (Modifiers)
INSERT INTO products (name, slug, description, price_dzd, category_id, specs, images, stock_quantity, is_active)
SELECT
  'Softbox Rectangle 90x60cm',
  'softbox-rectangle-90x60cm',
  'Large rectangular softbox producing soft, even light with minimal hotspots. Includes inner and outer diffusion panels and a carrying bag. Compatible with Bowens mount.',
  15000,
  c.id,
  '{"Dimensions": "90 x 60 cm", "Mount": "Bowens S-Type", "Diffusion Layers": "2 (inner + outer)", "Material": "Silver interior, white diffusion", "Setup Time": "< 5 minutes", "Includes": "Carrying bag, speedring"}'::jsonb,
  '{}',
  10,
  true
FROM categories c WHERE c.slug = 'modifiers';

-- Product 3: Professional Tripod (Grip & Support)
INSERT INTO products (name, slug, description, price_dzd, category_id, specs, images, stock_quantity, is_active)
SELECT
  'Carbon Fibre Tripod Pro',
  'carbon-fibre-tripod-pro',
  'Lightweight yet sturdy carbon fibre tripod with a fluid ball head. Ideal for both photo and video work in the studio or on location.',
  45000,
  c.id,
  '{"Material": "Carbon Fibre", "Max Height": "180 cm", "Min Height": "25 cm", "Folded Length": "55 cm", "Max Load": "15 kg", "Head Type": "Fluid Ball Head", "Leg Sections": "4", "Weight": "1.6 kg", "Quick Release": "Arca-Swiss compatible"}'::jsonb,
  '{}',
  10,
  true
FROM categories c WHERE c.slug = 'grip-support';
