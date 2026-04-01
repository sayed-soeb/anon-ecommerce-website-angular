import { Injectable } from '@angular/core';
import {
  Banner,
  BlogPost,
  CategoryChip,
  DealProduct,
  FooterDirectory,
  MenuGroup,
  Product,
  ProductSection,
  ServiceItem,
  SidebarGroup,
  Testimonial,
} from '../models/store.models';

@Injectable({
  providedIn: 'root',
})
export class CatalogData {
  readonly socialLinks = [
    { icon: 'logo-facebook', label: 'Facebook' },
    { icon: 'logo-twitter', label: 'Twitter' },
    { icon: 'logo-instagram', label: 'Instagram' },
    { icon: 'logo-linkedin', label: 'LinkedIn' },
  ];

  readonly menuGroups: MenuGroup[] = [
    {
      id: 'electronics',
      title: 'Electronics',
      items: ['Desktop', 'Laptop', 'Camera', 'Tablet', 'Headphone'],
    },
    {
      id: 'mens',
      title: "Men's",
      items: ['Formal', 'Casual', 'Sports', 'Jacket', 'Sunglasses'],
    },
    {
      id: 'womens',
      title: "Women's",
      items: ['Formal', 'Casual', 'Perfume', 'Cosmetics', 'Bags'],
    },
    {
      id: 'gadgets',
      title: 'Gadgets',
      items: ['Smart Watch', 'Smart TV', 'Keyboard', 'Mouse', 'Microphone'],
    },
  ];

  readonly banners: Banner[] = [
    {
      id: 'banner-fashion',
      subtitle: 'Trending item',
      title: "Women's latest fashion sale",
      priceLabel: 'starting at $20.00',
      image: 'assets/images/banner-1.jpg',
      alt: "women's latest fashion sale",
      category: 'Clothes',
    },
    {
      id: 'banner-accessories',
      subtitle: 'Trending accessories',
      title: 'Modern sunglasses',
      priceLabel: 'starting at $15.00',
      image: 'assets/images/banner-2.jpg',
      alt: 'modern sunglasses',
      category: 'Glasses',
    },
    {
      id: 'banner-summer',
      subtitle: 'Sale offer',
      title: 'New fashion summer sale',
      priceLabel: 'starting at $29.99',
      image: 'assets/images/banner-3.jpg',
      alt: 'new fashion summer sale',
      category: 'Summer',
    },
  ];

  readonly categories: CategoryChip[] = [
    { id: 'dress-frock', title: 'Dress & frock', amount: 53, image: 'assets/images/icons/dress.svg', alt: 'dress and frock', filter: 'Clothes' },
    { id: 'winter-wear', title: 'Winter wear', amount: 58, image: 'assets/images/icons/coat.svg', alt: 'winter wear', filter: 'Jackets' },
    { id: 'glasses-lens', title: 'Glasses & lens', amount: 68, image: 'assets/images/icons/glasses.svg', alt: 'glasses and lens', filter: 'Glasses' },
    { id: 'shorts-jeans', title: 'Shorts & jeans', amount: 84, image: 'assets/images/icons/shorts.svg', alt: 'shorts and jeans', filter: 'Shorts' },
    { id: 't-shirts', title: 'T-shirts', amount: 35, image: 'assets/images/icons/tee.svg', alt: 't shirts', filter: 'Clothes' },
    { id: 'jacket', title: 'Jacket', amount: 16, image: 'assets/images/icons/jacket.svg', alt: 'jacket', filter: 'Jackets' },
    { id: 'watch', title: 'Watch', amount: 27, image: 'assets/images/icons/watch.svg', alt: 'watch', filter: 'Watches' },
    { id: 'hat-caps', title: 'Hat & caps', amount: 39, image: 'assets/images/icons/hat.svg', alt: 'hat and caps', filter: 'Accessories' },
  ];

  readonly sidebarGroups: SidebarGroup[] = [
    {
      id: 'clothes',
      title: 'Clothes',
      icon: 'assets/images/icons/dress.svg',
      alt: 'clothes',
      items: [
        { label: 'Shirt', stock: '300', filter: 'Shirt' },
        { label: 'Shorts & jeans', stock: '60', filter: 'Shorts' },
        { label: 'Jacket', stock: '50', filter: 'Jackets' },
        { label: 'Dress & frock', stock: '87', filter: 'Clothes' },
      ],
    },
    {
      id: 'footwear',
      title: 'Footwear',
      icon: 'assets/images/icons/shoes.svg',
      alt: 'footwear',
      items: [
        { label: 'Sports', stock: '45', filter: 'Sports' },
        { label: 'Formal', stock: '75', filter: 'Formal' },
        { label: 'Casual', stock: '35', filter: 'Casual' },
        { label: 'Safety Shoes', stock: '26', filter: 'Boots' },
      ],
    },
    {
      id: 'jewelry',
      title: 'Jewelry',
      icon: 'assets/images/icons/jewelry.svg',
      alt: 'jewelry',
      items: [
        { label: 'Earrings', stock: '46', filter: 'Jewellery' },
        { label: 'Couple Rings', stock: '73', filter: 'Jewellery' },
        { label: 'Necklace', stock: '61', filter: 'Jewellery' },
      ],
    },
    {
      id: 'cosmetics',
      title: 'Cosmetics',
      icon: 'assets/images/icons/cosmetics.svg',
      alt: 'cosmetics',
      items: [
        { label: 'Shampoo', stock: '68', filter: 'Cosmetics' },
        { label: 'Sunscreen', stock: '46', filter: 'Cosmetics' },
        { label: 'Body Wash', stock: '79', filter: 'Cosmetics' },
        { label: 'Makeup Kit', stock: '23', filter: 'Cosmetics' },
      ],
    },
    {
      id: 'bags',
      title: 'Bags',
      icon: 'assets/images/icons/bag.svg',
      alt: 'bags',
      items: [
        { label: 'Shopping Bag', stock: '62', filter: 'Accessories' },
        { label: 'Gym Backpack', stock: '35', filter: 'Accessories' },
        { label: 'Purse', stock: '80', filter: 'Accessories' },
        { label: 'Wallet', stock: '75', filter: 'Accessories' },
      ],
    },
  ];

  readonly products: Product[] = [
    { id: 'baby-fabric-shoes', title: 'Baby Fabric Shoes', category: 'Best Seller', group: 'Sports', image: 'assets/images/products/1.jpg', price: 4, originalPrice: 5, rating: 5, description: 'Soft everyday footwear with a lightweight sole and premium fabric upper.' },
    { id: 'mens-hoodie-tee', title: "Men's Hoodies T-Shirt", category: 'Best Seller', group: 'Clothes', image: 'assets/images/products/2.jpg', price: 7, originalPrice: 17, rating: 4.5, description: 'Relaxed streetwear essential with breathable cotton feel.' },
    { id: 'girls-tshirt', title: 'Girls T-Shirt', category: 'Best Seller', group: 'Clothes', image: 'assets/images/products/3.jpg', price: 3, originalPrice: 5, rating: 4.5, description: 'Bright casual basic built for all-day comfort.' },
    { id: 'woolen-hat', title: 'Woolen Hat For Men', category: 'Best Seller', group: 'Accessories', image: 'assets/images/products/4.jpg', price: 12, originalPrice: 15, rating: 5, description: 'Cold-weather staple with a soft knit finish.' },
    { id: 'relaxed-full-sleeve', title: 'Relaxed Short Full Sleeve T-Shirt', category: 'New Arrivals', group: 'Clothes', image: 'assets/images/products/clothes-1.jpg', price: 45, originalPrice: 12, rating: 4, description: 'Layer-friendly silhouette with a soft washed finish.' },
    { id: 'embro-top', title: 'Girls Pink Embro Design Top', category: 'New Arrivals', group: 'Clothes', image: 'assets/images/products/clothes-2.jpg', price: 61, originalPrice: 9, rating: 4, description: 'Light festive top with textured embroidery details.' },
    { id: 'floral-midi-skirt', title: 'Black Floral Wrap Midi Skirt', category: 'New Arrivals', group: 'Clothes', image: 'assets/images/products/clothes-3.jpg', hoverImage: 'assets/images/products/clothes-4.jpg', price: 25, originalPrice: 35, rating: 5, badge: 'new', badgeStyle: 'pink', description: 'Statement floral skirt with flattering wrap construction.' },
    { id: 'cotton-shirt', title: 'Pure Garment Dyed Cotton Shirt', category: 'New Arrivals', group: 'Shirt', image: 'assets/images/products/shirt-1.jpg', hoverImage: 'assets/images/products/shirt-2.jpg', price: 45, originalPrice: 56, rating: 3.5, badge: 'sale', badgeStyle: 'black', description: 'Sharp everyday shirt with clean tailoring and garment-dyed texture.' },
    { id: 'fleece-jacket', title: 'MEN Yarn Fleece Full-Zip Jacket', category: 'New Arrivals', group: 'Jackets', image: 'assets/images/products/jacket-5.jpg', hoverImage: 'assets/images/products/jacket-6.jpg', price: 58, originalPrice: 65, rating: 3.5, description: 'Warm fleece layer built for colder commutes and travel.' },
    { id: 'leather-jacket-brown', title: 'Mens Winter Leathers Jackets', category: 'New Products', group: 'Jackets', image: 'assets/images/products/jacket-3.jpg', hoverImage: 'assets/images/products/jacket-4.jpg', price: 48, originalPrice: 75, rating: 3, badge: '15%', badgeStyle: 'default', description: 'Structured leather outerwear with a versatile cold-season fit.' },
    { id: 'sweatshorts', title: 'Better Basics French Terry Sweatshorts', category: 'New Arrivals', group: 'Shorts', image: 'assets/images/products/shorts-1.jpg', price: 20, originalPrice: 10, rating: 4, description: 'Athleisure-ready shorts with soft terry interior.' },
    { id: 'running-shoes-white', title: 'Running & Trekking Shoes - White', category: 'Trending', group: 'Sports', image: 'assets/images/products/sports-1.jpg', price: 49, originalPrice: 15, rating: 4, description: 'Responsive pair designed for training days and trail walks.' },
    { id: 'running-shoes-black', title: 'Trekking & Running Shoes - Black', category: 'Trending', group: 'Sports', image: 'assets/images/products/sports-2.jpg', price: 78, originalPrice: 36, rating: 4, description: 'All-purpose trainer with grip-focused outsole.' },
    { id: 'party-wear-shoes', title: 'Womens Party Wear Shoes', category: 'Trending', group: 'Party Wear', image: 'assets/images/products/party-wear-1.jpg', hoverImage: 'assets/images/products/party-wear-2.jpg', price: 25, originalPrice: 30, rating: 3, badge: 'sale', badgeStyle: 'black', description: 'Dress-ready heels with a polished finish for events and evenings.' },
    { id: 'sports-claw-women', title: "Sports Claw Women's Shoes", category: 'Trending', group: 'Sports', image: 'assets/images/products/sports-3.jpg', price: 54, originalPrice: 65, rating: 4, description: 'Agile low-profile shoe for quick sessions and active days.' },
    { id: 'air-trekking-shoes', title: 'Air Trekking Shoes - White', category: 'Trending', group: 'Sports', image: 'assets/images/products/sports-6.jpg', price: 52, originalPrice: 55, rating: 4, description: 'Stable trekking sole with cushioned comfort underfoot.' },
    { id: 'suede-boots', title: 'Boot With Suede Detail', category: 'Trending', group: 'Boots', image: 'assets/images/products/shoe-3.jpg', price: 20, originalPrice: 30, rating: 4, description: 'Refined suede-accented boot for dressed-up casual looks.' },
    { id: 'formal-leather-shoes', title: "Men's Leather Formal Wear Shoes", category: 'Trending', group: 'Formal', image: 'assets/images/products/shoe-1.jpg', price: 56, originalPrice: 78, rating: 4, description: 'Classic leather formal pair with a modern lightweight sole.' },
    { id: 'casual-brown-shoes', title: "Casual Men's Brown Shoes", category: 'New Products', group: 'Casual', image: 'assets/images/products/shoe-2.jpg', hoverImage: 'assets/images/products/shoe-2_1.jpg', price: 99, originalPrice: 105, rating: 5, description: 'Versatile brown casual shoe suited for daily wear and travel.' },
    { id: 'pocket-watch', title: 'Pocket Watch Leather Pouch', category: 'Top Rated', group: 'Watches', image: 'assets/images/products/watch-3.jpg', hoverImage: 'assets/images/products/watch-4.jpg', price: 150, originalPrice: 170, rating: 3, badge: 'sale', badgeStyle: 'black', description: 'Vintage-inspired statement watch with leather pouch detailing.' },
    { id: 'smart-watch', title: 'Smart Watche Vital Plus', category: 'Top Rated', group: 'Watches', image: 'assets/images/products/watch-1.jpg', hoverImage: 'assets/images/products/watch-2.jpg', price: 100, originalPrice: 120, rating: 4, description: 'Connected watch with sleek styling and everyday health features.' },
    { id: 'silver-necklace', title: 'Silver Deer Heart Necklace', category: 'Top Rated', group: 'Jewellery', image: 'assets/images/products/jewellery-3.jpg', price: 84, originalPrice: 30, rating: 4, description: 'Elegant deer-heart pendant designed to stand out without excess.' },
    { id: 'classic-ring', title: 'Platinum Zircon Classic Ring', category: 'Top Rated', group: 'Jewellery', image: 'assets/images/products/jewellery-2.jpg', price: 62, originalPrice: 65, rating: 4, description: 'Polished zircon ring with a premium ceremonial finish.' },
    { id: 'rose-gold-earrings', title: 'Rose Gold Peacock Earrings', category: 'Top Rated', group: 'Jewellery', image: 'assets/images/products/jewellery-1.jpg', price: 20, originalPrice: 30, rating: 4, description: 'Iconic peacock-inspired earrings with a warm rose-gold tone.' },
    { id: 'titan-perfume', title: 'Titan 100 Ml Womens Perfume', category: 'Top Rated', group: 'Perfume', image: 'assets/images/products/perfume.jpg', price: 42, originalPrice: 10, rating: 4, description: 'Long-lasting floral perfume balanced for daytime and evening wear.' },
    { id: 'reversible-belt', title: "Men's Leather Reversible Belt", category: 'Top Rated', group: 'Accessories', image: 'assets/images/products/belt.jpg', price: 24, originalPrice: 10, rating: 4, description: 'Dual-finish reversible belt that covers formal and casual outfits.' },
    { id: 'conditioner-pack', title: 'Shampoo Conditioner Packs', category: 'Top Rated', group: 'Cosmetics', image: 'assets/images/products/shampoo.jpg', price: 20, originalPrice: 30, rating: 4, description: 'Salon-inspired care bundle for daily hair maintenance.' },
    { id: 'leather-jacket-classic', title: 'Mens Winter Leathers Jackets', category: 'New Products', group: 'Jackets', image: 'assets/images/products/jacket-1.jpg', hoverImage: 'assets/images/products/jacket-2.jpg', price: 32, originalPrice: 20, rating: 3.5, description: 'Classic winter leather jacket with clean panel construction.' },
  ];

  readonly bestSellerIds = ['baby-fabric-shoes', 'mens-hoodie-tee', 'girls-tshirt', 'woolen-hat'];

  readonly productSections: ProductSection[] = [
    { id: 'new-arrivals', title: 'New Arrivals', productIds: ['relaxed-full-sleeve', 'embro-top', 'floral-midi-skirt', 'cotton-shirt', 'fleece-jacket', 'leather-jacket-classic', 'leather-jacket-brown', 'sweatshorts'] },
    { id: 'trending', title: 'Trending', productIds: ['running-shoes-white', 'running-shoes-black', 'party-wear-shoes', 'sports-claw-women', 'air-trekking-shoes', 'suede-boots', 'formal-leather-shoes', 'casual-brown-shoes'] },
    { id: 'top-rated', title: 'Top Rated', productIds: ['pocket-watch', 'silver-necklace', 'titan-perfume', 'reversible-belt', 'classic-ring', 'smart-watch', 'conditioner-pack', 'rose-gold-earrings'] },
  ];

  readonly featuredDeals: DealProduct[] = [
    { id: 'deal-shampoo-pack', title: 'Shampoo, Conditioner & Facewash Packs', category: 'Deal Of The Day', group: 'Cosmetics', image: 'assets/images/products/shampoo.jpg', price: 150, originalPrice: 200, rating: 3, description: 'Premium grooming bundle with daily care essentials and limited-time savings.', sold: 20, available: 40, expiresAt: '2026-12-31T23:59:59.000Z' },
    { id: 'deal-rose-earrings', title: 'Rose Gold Diamonds Earring', category: 'Deal Of The Day', group: 'Jewellery', image: 'assets/images/products/jewellery-1.jpg', price: 1990, originalPrice: 2000, rating: 3, description: 'Luxury evening earrings presented as a hero deal with a fast-closing window.', sold: 15, available: 40, expiresAt: '2026-10-15T18:00:00.000Z' },
  ];

  readonly productGridIds = [
    'leather-jacket-brown',
    'cotton-shirt',
    'fleece-jacket',
    'floral-midi-skirt',
    'casual-brown-shoes',
    'pocket-watch',
    'smart-watch',
    'party-wear-shoes',
    'leather-jacket-classic',
    'running-shoes-white',
    'rose-gold-earrings',
    'titan-perfume',
  ];

  readonly testimonial: Testimonial = {
    name: 'Alan Doe',
    title: 'CEO & Founder Invision',
    image: 'assets/images/testimonial-1.jpg',
    quote: 'The Angular rebuild keeps the same visual identity but finally makes the shopping experience usable with real search, quick view, and persistent cart behavior.',
  };

  readonly cta = {
    image: 'assets/images/cta-banner.jpg',
    title: 'Summer collection',
    subtitle: '25% discount',
    caption: 'Starting @ $10',
    category: 'Summer',
  };

  readonly serviceItems: ServiceItem[] = [
    { id: 'worldwide', title: 'Worldwide Delivery', description: 'For Order Over $100', icon: 'boat-outline' },
    { id: 'next-day', title: 'Next Day Delivery', description: 'UK Orders Only', icon: 'rocket-outline' },
    { id: 'support', title: 'Best Online Support', description: 'Hours: 8AM - 11PM', icon: 'call-outline' },
    { id: 'return', title: 'Return Policy', description: 'Easy & Free Return', icon: 'arrow-undo-outline' },
    { id: 'cashback', title: '30% Money Back', description: 'For Order Over $100', icon: 'ticket-outline' },
  ];

  readonly blogPosts: BlogPost[] = [
    { id: 'blog-1', category: 'Fashion', title: 'Clothes Retail KPIs 2021 Guide for Clothes Executives.', image: 'assets/images/blog-1.jpg', author: 'By Admin', publishedAt: '2026-04-01' },
    { id: 'blog-2', category: 'Clothes', title: 'Curbside Fashion Trends: How to Win the Pickup Battle.', image: 'assets/images/blog-2.jpg', author: 'By Admin', publishedAt: '2026-03-26' },
    { id: 'blog-3', category: 'Shoes', title: 'EBT Vendors: Claim Your Share of SNAP Online Revenue.', image: 'assets/images/blog-3.jpg', author: 'By Admin', publishedAt: '2026-03-20' },
    { id: 'blog-4', category: 'Electronics', title: 'Storefront Merchandising Moves That Lift Conversion.', image: 'assets/images/blog-4.jpg', author: 'By Admin', publishedAt: '2026-03-13' },
  ];

  readonly footerDirectories: FooterDirectory[] = [
    { title: 'Fashion', links: ['T-shirt', 'Shirts', 'Shorts & jeans', 'Jacket', 'Dress & frock', 'Innerwear', 'Hosiery'] },
    { title: 'Footwear', links: ['Sport', 'Formal', 'Boots', 'Casual', 'Cowboy shoes', 'Safety shoes', 'Party wear shoes'] },
    { title: 'Jewellery', links: ['Necklace', 'Earrings', 'Couple rings', 'Pendants', 'Crystal', 'Bangles', 'Bracelets'] },
    { title: 'Cosmetics', links: ['Shampoo', 'Bodywash', 'Facewash', 'Makeup kit', 'Liner', 'Lipstick', 'Perfume'] },
  ];

  readonly footerColumns = {
    popular: ['Fashion', 'Electronics', 'Cosmetic', 'Health', 'Watches'],
    products: ['Prices Drop', 'New Products', 'Best Sales', 'Contact Us', 'Sitemap'],
    company: ['Delivery', 'Legal Notice', 'Terms & Conditions', 'About Us', 'Secure Payment'],
    support: ['FAQ', 'How To Shop', 'About Us', 'Contact Us', 'Return Policy'],
  };

  readonly paymentImage = 'assets/images/payment.png';

  getProduct(id: string): Product | undefined {
    return this.products.find((product) => product.id === id);
  }

  getProducts(ids: string[]): Product[] {
    return ids
      .map((id) => this.getProduct(id))
      .filter((product): product is Product => Boolean(product));
  }

  get productGrid(): Product[] {
    return this.getProducts(this.productGridIds);
  }

  get bestSellers(): Product[] {
    return this.getProducts(this.bestSellerIds);
  }
}
