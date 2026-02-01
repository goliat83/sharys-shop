import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'pulseras-miyuki' },
      update: {},
      create: { name: 'Pulseras Miyuki', slug: 'pulseras-miyuki' }
    }),
    prisma.category.upsert({
      where: { slug: 'collares' },
      update: {},
      create: { name: 'Collares', slug: 'collares' }
    }),
    prisma.category.upsert({
      where: { slug: 'aretes' },
      update: {},
      create: { name: 'Aretes', slug: 'aretes' }
    }),
    prisma.category.upsert({
      where: { slug: 'anillos' },
      update: {},
      create: { name: 'Anillos', slug: 'anillos' }
    }),
    prisma.category.upsert({
      where: { slug: 'accesorios' },
      update: {},
      create: { name: 'Accesorios', slug: 'accesorios' }
    }),
    prisma.category.upsert({
      where: { slug: 'bisuteria' },
      update: {},
      create: { name: 'Bisutería', slug: 'bisuteria' }
    })
  ]);

  const [pulserasCat, collaresCat, aretesCat, anillosCat, accesoriosCat, bisuteriaCat] = categories;

  // Create products
  const products = [
    // Pulseras Miyuki
    {
      name: 'Pulsera Miyuki Flor de Loto',
      slug: 'pulsera-miyuki-flor-loto',
      description: 'Hermosa pulsera tejida a mano con cuentas Miyuki Delica, diseño de flor de loto en tonos dorados y verdes. Ajustable con nudo corredizo.',
      price: 85.00,
      stock: 15,
      images: JSON.stringify(['/images/products/pulsera-loto-1.jpg', '/images/products/pulsera-loto-2.jpg']),
      categoryId: pulserasCat.id,
      type: 'Pulsera',
      gender: 'Mujer',
      size: '5mm',
      featured: true,
      isNew: true
    },
    {
      name: 'Pulsera Miyuki Ojo Turco',
      slug: 'pulsera-miyuki-ojo-turco',
      description: 'Pulsera protectora con diseño de ojo turco en cuentas Miyuki. Colores azul y blanco tradicionales con detalles dorados.',
      price: 75.00,
      stock: 20,
      images: JSON.stringify(['/images/products/pulsera-ojo-1.jpg']),
      categoryId: pulserasCat.id,
      type: 'Pulsera',
      gender: 'Unisex',
      size: '5mm',
      featured: true,
      isNew: false
    },
    {
      name: 'Pulsera Miyuki Geométrica',
      slug: 'pulsera-miyuki-geometrica',
      description: 'Diseño moderno con patrones geométricos en tonos verde oscuro y dorado. Perfecta para uso diario.',
      price: 90.00,
      stock: 12,
      images: JSON.stringify(['/images/products/pulsera-geo-1.jpg', '/images/products/pulsera-geo-2.jpg']),
      categoryId: pulserasCat.id,
      type: 'Pulsera',
      gender: 'Mujer',
      size: '6mm',
      featured: false,
      isNew: true
    },
    {
      name: 'Pulsera Miyuki Tribal Hombre',
      slug: 'pulsera-miyuki-tribal-hombre',
      description: 'Pulsera masculina con diseño tribal en tonos negros, grises y dorado. Acabado mate elegante.',
      price: 80.00,
      stock: 18,
      images: JSON.stringify(['/images/products/pulsera-tribal-1.jpg']),
      categoryId: pulserasCat.id,
      type: 'Pulsera',
      gender: 'Hombre',
      size: '8mm',
      featured: true,
      isNew: false
    },
    // Collares
    {
      name: 'Collar Miyuki Corazón',
      slug: 'collar-miyuki-corazon',
      description: 'Delicado collar con dije de corazón tejido en Miyuki. Cadena bañada en oro de 18k.',
      price: 120.00,
      stock: 10,
      images: JSON.stringify(['/images/products/collar-corazon-1.jpg']),
      categoryId: collaresCat.id,
      type: 'Collar',
      gender: 'Mujer',
      size: null,
      featured: true,
      isNew: true
    },
    {
      name: 'Collar Estrella de Mar',
      slug: 'collar-estrella-mar',
      description: 'Collar playero con dije de estrella de mar en tonos turquesa y arena. Incluye extensión.',
      price: 95.00,
      stock: 8,
      images: JSON.stringify(['/images/products/collar-estrella-1.jpg']),
      categoryId: collaresCat.id,
      type: 'Collar',
      gender: 'Mujer',
      size: null,
      featured: false,
      isNew: false
    },
    // Aretes
    {
      name: 'Aretes Miyuki Gota',
      slug: 'aretes-miyuki-gota',
      description: 'Elegantes aretes en forma de gota con degradado de verde a dorado. Postes de acero quirúrgico.',
      price: 65.00,
      stock: 25,
      images: JSON.stringify(['/images/products/aretes-gota-1.jpg']),
      categoryId: aretesCat.id,
      type: 'Arete',
      gender: 'Mujer',
      size: null,
      featured: true,
      isNew: false
    },
    {
      name: 'Aretes Argolla Miyuki',
      slug: 'aretes-argolla-miyuki',
      description: 'Argollas medianas decoradas con cuentas Miyuki en patrón de grecas. Base de acero inoxidable.',
      price: 70.00,
      stock: 15,
      images: JSON.stringify(['/images/products/aretes-argolla-1.jpg']),
      categoryId: aretesCat.id,
      type: 'Arete',
      gender: 'Mujer',
      size: null,
      featured: false,
      isNew: true
    },
    // Anillos
    {
      name: 'Anillo Miyuki Flores',
      slug: 'anillo-miyuki-flores',
      description: 'Anillo ajustable con diseño de flores pequeñas. Ideal para apilar con otros anillos.',
      price: 45.00,
      stock: 30,
      images: JSON.stringify(['/images/products/anillo-flores-1.jpg']),
      categoryId: anillosCat.id,
      type: 'Anillo',
      gender: 'Mujer',
      size: null,
      featured: false,
      isNew: true
    },
    // Accesorios
    {
      name: 'Llavero Miyuki Inicial',
      slug: 'llavero-miyuki-inicial',
      description: 'Llavero personalizable con tu inicial en cuentas Miyuki. Disponible en varios colores.',
      price: 35.00,
      stock: 50,
      images: JSON.stringify(['/images/products/llavero-1.jpg']),
      categoryId: accesoriosCat.id,
      type: 'Accesorio',
      gender: 'Unisex',
      size: null,
      featured: false,
      isNew: false
    },
    // Bisutería
    {
      name: 'Set Completo Miyuki Elegance',
      slug: 'set-miyuki-elegance',
      description: 'Set de 3 piezas: pulsera, aretes y collar a juego. Diseño elegante en verde y dorado.',
      price: 250.00,
      stock: 5,
      images: JSON.stringify(['/images/products/set-elegance-1.jpg', '/images/products/set-elegance-2.jpg']),
      categoryId: bisuteriaCat.id,
      type: 'Set',
      gender: 'Mujer',
      size: null,
      featured: true,
      isNew: true
    }
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product
    });
  }

  // Create demo user
  const hashedPassword = await bcrypt.hash('demo123', 10);
  await prisma.user.upsert({
    where: { email: 'demo@sharyshop.com' },
    update: {},
    create: {
      email: 'demo@sharyshop.com',
      password: hashedPassword,
      name: 'Usuario Demo'
    }
  });

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
