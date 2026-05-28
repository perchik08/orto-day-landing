import Container from '../ui/Container';
import SectionTitle from '../ui/SectionTitle';
import ProductCard from './ProductCard';
import { StaggerGrid } from '../ui/AnimateIn';
import { products, specialProducts } from '../../data/products';

export default function Products() {
  return (
    <section id="products" className="bg-background-alt py-16 md:py-24">
      <Container>
        <SectionTitle
          title="Изготавливаем протезы под разные задачи и уровень активности"
          description="Подбираем решение не «по каталогу», а под конкретного человека: его образ жизни, физическое состояние, цели и ежедневные нагрузки. Протез голени и протез бедра в Краснодаре — с индивидуальным подходом."
        />

        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant={product.id === 'bionic' ? 'tech' : 'standard'}
            />
          ))}
        </StaggerGrid>

        <div className="mt-16 md:mt-20">
          <h3 className="mb-8 text-2xl font-bold text-foreground">Особые решения</h3>
          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {specialProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="special" />
            ))}
          </StaggerGrid>
        </div>
      </Container>
    </section>
  );
}
