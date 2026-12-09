import { CategoryGrid, FeatureStrip, Hero, ProductGrid, PromoBanner, SectionHeading, Testimonials } from "@/components/home/sections";
import { ProductCard } from "@/components/product-card";
import { bestSellers, featuredCategories, newArrivals, testimonials } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="container-page">
        <SectionHeading title="Kategoriyalar" subtitle="Ən çox axtarılan məhsul qrupları" />
        <CategoryGrid categories={featuredCategories} />
      </section>

      <section className="container-page">
        <SectionHeading title="Çox satılanlar" subtitle="Mağazamızın ən çox seçilən məhsulları" />
        <ProductGrid>
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductGrid>
      </section>

      <PromoBanner />

      <section className="container-page" id="yeni">
        <SectionHeading title="Yeni məhsullar" subtitle="Bu həftə mağazaya əlavə olunanlar" />
        <ProductGrid>
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductGrid>
      </section>

      <FeatureStrip />
      <Testimonials items={testimonials} />
    </>
  );
}
