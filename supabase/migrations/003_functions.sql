-- Atomic order creation with stock validation
-- SECURITY DEFINER so anonymous users can call this even though they can't directly insert
CREATE OR REPLACE FUNCTION create_order_with_items(
  p_customer_name text,
  p_phone text,
  p_email text,
  p_wilaya_code text,
  p_commune text,
  p_address text,
  p_total_dzd int,
  p_shipping_dzd int,
  p_user_id uuid,
  p_items jsonb  -- array of {product_id, quantity, unit_price_dzd}
)
RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER AS $$
DECLARE
  v_order_id uuid;
  v_item jsonb;
  v_new_stock int;
  v_product_name text;
BEGIN
  -- Insert the order
  INSERT INTO orders (
    customer_name, phone, email, wilaya_code, commune, address,
    total_dzd, shipping_dzd, user_id, status
  ) VALUES (
    p_customer_name, p_phone, p_email, p_wilaya_code, p_commune, p_address,
    p_total_dzd, p_shipping_dzd, p_user_id, 'pending'
  ) RETURNING id INTO v_order_id;

  -- Insert order items and decrement stock atomically
  FOR v_item IN SELECT * FROM jsonb_array_elements(p_items)
  LOOP
    INSERT INTO order_items (order_id, product_id, quantity, unit_price_dzd)
    VALUES (
      v_order_id,
      (v_item->>'product_id')::uuid,
      (v_item->>'quantity')::int,
      (v_item->>'unit_price_dzd')::int
    );

    -- Decrement stock; fails if insufficient
    UPDATE products
    SET stock_quantity = stock_quantity - (v_item->>'quantity')::int
    WHERE id = (v_item->>'product_id')::uuid
      AND stock_quantity >= (v_item->>'quantity')::int
    RETURNING stock_quantity INTO v_new_stock;

    IF v_new_stock IS NULL THEN
      SELECT name INTO v_product_name FROM products WHERE id = (v_item->>'product_id')::uuid;
      RAISE EXCEPTION 'insufficient_stock for product: % (id: %)', v_product_name, v_item->>'product_id';
    END IF;
  END LOOP;

  RETURN v_order_id;
END;
$$;
