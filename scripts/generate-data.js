const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'src', 'lib', 'data');
const libDir = path.join(__dirname, '..', 'src', 'lib');

// Generate links.ts
const generateLinksTs = () => {
  const affiliateLinksPath = path.join(dataDir, 'affiliateLinks.json');
  const linksTsPath = path.join(libDir, 'links.ts');

  try {
    const affiliateLinks = JSON.parse(fs.readFileSync(affiliateLinksPath, 'utf8'));

    const content = `export interface AffiliateLink {
  id: number;
  title: string;
  url: string;
  category: string;
  featured: boolean;
}

export const affiliateLinks: AffiliateLink[] = ${JSON.stringify(affiliateLinks, null, 2)};
`;
    fs.writeFileSync(linksTsPath, content, 'utf8');
    console.log('✅ Generated links.ts successfully!');
  } catch (error) {
    console.error('❌ Error generating links.ts:', error);
    process.exit(1);
  }
};

// Generate products.ts
const generateProductsTs = () => {
  const productsPath = path.join(dataDir, 'products.json');
  const productsTsPath = path.join(libDir, 'products.ts');

  try {
    const products = JSON.parse(fs.readFileSync(productsPath, 'utf8'));

    // Assuming categories and sortOptions are still hardcoded or derived elsewhere for now
    // If they also come from JSON, this part needs adjustment
    const categories = [
      { id: 'all', label: 'Semua', value: 'all' },
      { id: 'baju-melayu', label: 'Baju Melayu', value: 'baju-melayu' },
      { id: 'baju-kurung', label: 'Baju Kurung', value: 'baju-kurung' },
      { id: 'baby', label: 'Baby', value: 'baby' },
      { id: 'sibling-sets', label: 'Sibling Sets', value: 'sibling-sets' },
    ];

    const sortOptions = [
      { id: 'popular', label: 'Popular', value: 'popular' },
      { id: 'newest', label: 'Terbaru', value: 'newest' },
      { id: 'price-low', label: 'Harga: Rendah ke Tinggi', value: 'price-low' },
      { id: 'price-high', label: 'Harga: Tinggi ke Rendah', value: 'price-high' },
    ];

    const content = `export interface Product {
  id: string;
  title: string;
  category: 'baju-melayu' | 'baju-kurung' | 'baby' | 'sibling-sets' | 'all';
  priceRange: {
    min: number;
    max: number;
  };
  imageUrl: string;
  affiliateUrl: string;
  sizes: string[];
  colors: string[];
  features: string[];
  description: string;
  isPopular?: boolean;
  isNew?: boolean;
}

export const products: Product[] = ${JSON.stringify(products, null, 2)};

export const categories = ${JSON.stringify(categories, null, 2)} as const;

export const sortOptions = ${JSON.stringify(sortOptions, null, 2)} as const;
`;
    fs.writeFileSync(productsTsPath, content, 'utf8');
    console.log('✅ Generated products.ts successfully!');
  } catch (error) {
    console.error('❌ Error generating products.ts:', error);
    process.exit(1);
  }
};

generateLinksTs();
generateProductsTs();