-- Demo data. Safe to run once on a fresh project.
insert into public.categories (name, slug, description) values
  ('İt qidası', 'it-qidasi', 'Quru və yaş it yemləri'),
  ('Pişik qidası', 'pisik-qidasi', 'Quru və yaş pişik yemləri'),
  ('Oyuncaqlar', 'oyuncaqlar', 'Ev heyvanları üçün oyuncaqlar'),
  ('Aksesuarlar', 'aksesuarlar', 'Boyunbağı, daşıyıcı və digər aksesuarlar')
on conflict (slug) do nothing;

insert into public.products (category_id, name, slug, description, price, stock)
select c.id, 'Premium quru it yemi 3 kq', 'premium-quru-it-yemi-3kg', 'Yetkin itlər üçün tam qida.', 34.90, 25
from public.categories c where c.slug = 'it-qidasi'
on conflict (slug) do nothing;

insert into public.products (category_id, name, slug, description, price, stock)
select c.id, 'Pişik üçün yaş yem 400 q', 'pisik-yas-yem-400q', 'Toyuq əti ilə yaş yem.', 3.50, 120
from public.categories c where c.slug = 'pisik-qidasi'
on conflict (slug) do nothing;

insert into public.products (category_id, name, slug, description, price, stock)
select c.id, 'Rezin oyuncaq top', 'rezin-oyuncaq-top', 'Kiçik və orta irk itlər üçün.', 6.00, 40
from public.categories c where c.slug = 'oyuncaqlar'
on conflict (slug) do nothing;

insert into public.product_images (product_id, url, alt, position)
select p.id, 'https://placehold.co/600x600', p.name, 0
from public.products p
where p.slug in ('premium-quru-it-yemi-3kg', 'pisik-yas-yem-400q', 'rezin-oyuncaq-top')
  and not exists (select 1 from public.product_images i where i.product_id = p.id);
