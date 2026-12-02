

export const SAMPLE_BANNER = [
  {
    _id: "banner1",
    name: "Banner 1",
    image: "https://globalkarobar.com.np/public/uploads/all/iWQyZi5PAje4rniN1X4MWdQTNRrvwRERedsN6ffx.jpg",
    mobile: "https://globalkarobar.com.np/public/uploads/all/wBWlkP9bw7IWQzdfi5FXm6ZQ0QXgHkoNWX7tUzPi.jpg"
  },
  {
    _id: "banner2",
    name: "Banner 2",
    image: "https://globalkarobar.com.np/public/uploads/all/wBWlkP9bw7IWQzdfi5FXm6ZQ0QXgHkoNWX7tUzPi.jpg",
    mobile: "https://globalkarobar.com.np/public/uploads/all/iWQyZi5PAje4rniN1X4MWdQTNRrvwRERedsN6ffx.jpg"
  },
  {
    _id: "banner3",
    name: "Banner 3",
    image: "https://gharkomaya.nepalisoftware.com.np/_next/image?url=https%3A%2F%2Fservergharkomaya.nepalisoftware.com.np%2Fuploads%2F35570bd0-1c3e-46ac-a893-29e0160bc6b2.jpg&w=640&q=75",
    mobile: "https://gharkomaya.nepalisoftware.com.np/_next/image?url=https%3A%2F%2Fservergharkomaya.nepalisoftware.com.np%2Fuploads%2F35570bd0-1c3e-46ac-a893-29e0160bc6b2.jpg&w=640&q=75"
  },
{
  _id: "banner4",
  name: "Banner 4",
  image: "https://gharkomaya.nepalisoftware.com.np/_next/image?url=https%3A%2F%2Fservergharkomaya.nepalisoftware.com.np%2Fuploads%2F85ba39cd-949e-4df9-a5af-d442050fe8ef.webp&w=640&q=75",
  mobile: "https://gharkomaya.nepalisoftware.com.np/_next/image?url=https%3A%2F%2Fservergharkomaya.nepalisoftware.com.np%2Fuploads%2F85ba39cd-949e-4df9-a5af-d442050fe8ef.webp&w=640&q=75"
}
]


export const SAMPLE_CATEGORIES = [
  {
    _id: "cat1",
    name: "Electronics",
    slug: "electronics",
    subCategories: [
      {
        _id: "sub1",
        name: "Mobile Phones",
        slug: "mobile-phones",
        subSubCategories: [
          { _id: "subsub1", name: "Smartphones", slug: "smartphones" },
          { _id: "subsub2", name: "Feature Phones", slug: "feature-phones" },
          { _id: "subsub3", name: "Foldable Phones", slug: "foldable-phones" },
          { _id: "subsub4", name: "Gaming Phones", slug: "gaming-phones" }
        ]
      },
      {
        _id: "sub2",
        name: "Laptops",
        slug: "laptops",
        subSubCategories: [
          { _id: "subsub5", name: "Gaming Laptops", slug: "gaming-laptops" },
          { _id: "subsub6", name: "Business Laptops", slug: "business-laptops" },
          { _id: "subsub7", name: "2-in-1 Laptops", slug: "2-in-1-laptops" }
        ]
      },
      {
        _id: "sub3",
        name: "Tablets",
        slug: "tablets",
        subSubCategories: [
          { _id: "subsub8", name: "Android Tablets", slug: "android-tablets" },
          { _id: "subsub9", name: "iOS Tablets", slug: "ios-tablets" },
          { _id: "subsub10", name: "Windows Tablets", slug: "windows-tablets" }
        ]
      },
      {
        _id: "sub4",
        name: "Accessories",
        slug: "accessories",
        subSubCategories: [
          { _id: "subsub11", name: "Headphones", slug: "headphones" },
          { _id: "subsub12", name: "Chargers", slug: "chargers" },
          { _id: "subsub13", name: "Smartwatches", slug: "smartwatches" }
        ]
      }
    ]
  },

  {
    _id: "cat2",
    name: "Fashion",
    slug: "fashion",
    subCategories: [
      {
        _id: "sub5",
        name: "Men",
        slug: "men-fashion",
        subSubCategories: [
          { _id: "subsub14", name: "T-Shirts", slug: "t-shirts" },
          { _id: "subsub15", name: "Jeans", slug: "jeans" },
          { _id: "subsub16", name: "Jackets", slug: "jackets" },
          { _id: "subsub17", name: "Shoes", slug: "shoes" }
        ]
      },
      {
        _id: "sub6",
        name: "Women",
        slug: "women-fashion",
        subSubCategories: [
          { _id: "subsub18", name: "Dresses", slug: "dresses" },
          { _id: "subsub19", name: "Handbags", slug: "handbags" },
          { _id: "subsub20", name: "Shoes", slug: "women-shoes" },
          { _id: "subsub21", name: "Jackets & Coats", slug: "jackets-coats" }
        ]
      },
      {
        _id: "sub7",
        name: "Accessories",
        slug: "fashion-accessories",
        subSubCategories: [
          { _id: "subsub22", name: "Watches", slug: "watches" },
          { _id: "subsub23", name: "Sunglasses", slug: "sunglasses" },
          { _id: "subsub24", name: "Jewelry", slug: "jewelry" }
        ]
      }
    ]
  },

  {
    _id: "cat3",
    name: "Home & Kitchen",
    slug: "home-kitchen",
    subCategories: [
      {
        _id: "sub8",
        name: "Kitchen Appliances",
        slug: "kitchen-appliances",
        subSubCategories: [
          { _id: "subsub25", name: "Blenders", slug: "blenders" },
          { _id: "subsub26", name: "Microwaves", slug: "microwaves" },
          { _id: "subsub27", name: "Coffee Makers", slug: "coffee-makers" },
          { _id: "subsub28", name: "Toasters", slug: "toasters" }
        ]
      },
      {
        _id: "sub9",
        name: "Furniture",
        slug: "furniture",
        subSubCategories: [
          { _id: "subsub29", name: "Sofas", slug: "sofas" },
          { _id: "subsub30", name: "Beds", slug: "beds" },
          { _id: "subsub31", name: "Chairs", slug: "chairs" }
        ]
      },
      {
        _id: "sub10",
        name: "Bedding & Linen",
        slug: "bedding-linen",
        subSubCategories: [
          { _id: "subsub32", name: "Bedding Sets", slug: "bedding-sets" },
          { _id: "subsub33", name: "Pillows & Cushions", slug: "pillows-cushions" },
          { _id: "subsub34", name: "Mattresses", slug: "mattresses" }
        ]
      },
      {
        _id: "sub11",
        name: "Storage & Organization",
        slug: "storage-organization",
        subSubCategories: [
          { _id: "subsub35", name: "Shelving", slug: "shelving" },
          { _id: "subsub36", name: "Storage Bins", slug: "storage-bins" },
          { _id: "subsub37", name: "Closet Organizers", slug: "closet-organizers" }
        ]
      }
    ]
  },

  {
    _id: "cat4",
    name: "Beauty & Health",
    slug: "beauty-health",
    subCategories: [
      {
        _id: "sub12",
        name: "Skincare",
        slug: "skincare",
        subSubCategories: [
          { _id: "subsub38", name: "Face Wash", slug: "face-wash" },
          { _id: "subsub39", name: "Moisturizers", slug: "moisturizers" },
          { _id: "subsub40", name: "Face Masks", slug: "face-masks" }
        ]
      },
      {
        _id: "sub13",
        name: "Hair Care",
        slug: "hair-care",
        subSubCategories: [
          { _id: "subsub41", name: "Shampoos", slug: "shampoos" },
          { _id: "subsub42", name: "Conditioners", slug: "conditioners" },
          { _id: "subsub43", name: "Hair Oils", slug: "hair-oils" }
        ]
      },
      {
        _id: "sub14",
        name: "Makeup",
        slug: "makeup",
        subSubCategories: [
          { _id: "subsub44", name: "Foundations", slug: "foundations" },
          { _id: "subsub45", name: "Lipsticks", slug: "lipsticks" },
          { _id: "subsub46", name: "Mascaras", slug: "mascaras" }
        ]
      }
    ]
  },

  {
    _id: "cat5",
    name: "Sports & Outdoors",
    slug: "sports-outdoors",
    subCategories: [
      {
        _id: "sub15",
        name: "Fitness Equipment",
        slug: "fitness-equipment",
        subSubCategories: [
          { _id: "subsub47", name: "Treadmills", slug: "treadmills" },
          { _id: "subsub48", name: "Exercise Bikes", slug: "exercise-bikes" }
        ]
      },
      {
        _id: "sub16",
        name: "Outdoor Gear",
        slug: "outdoor-gear",
        subSubCategories: [
          { _id: "subsub49", name: "Camping", slug: "camping" },
          { _id: "subsub50", name: "Hiking", slug: "hiking" }
        ]
      }
    ]
  },
  {
    _id: "cat6",
    name: "Automotive",
    slug: "automotive",
    subCategories: [
      {
        _id: "sub17",
        name: "Car Accessories",
        slug: "car-accessories",
        subSubCategories: [
          { _id: "subsub51", name: "Seat Covers", slug: "seat-covers" },
          { _id: "subsub52", name: "Floor Mats", slug: "floor-mats" },
          { _id: "subsub53", name: "Car Organizers", slug: "car-organizers" }
        ]
      },
      {
        _id: "sub18",
        name: "Motorcycle Accessories",
        slug: "motorcycle-accessories",
        subSubCategories: [
          { _id: "subsub54", name: "Helmets", slug: "helmets" },
          { _id: "subsub55", name: "Riding Gloves", slug: "riding-gloves" },
          { _id: "subsub56", name: "Bike Covers", slug: "bike-covers" }
        ]
      },
      {
        _id: "sub19",
        name: "Vehicle Care",
        slug: "vehicle-care",
        subSubCategories: [
          { _id: "subsub57", name: "Car Wash", slug: "car-wash" },
          { _id: "subsub58", name: "Polish & Wax", slug: "polish-wax" },
          { _id: "subsub59", name: "Interior Cleaners", slug: "interior-cleaners" }
        ]
      }
    ]
  },

  {
    _id: "cat7",
    name: "Toys & Games",
    slug: "toys-games",
    subCategories: [
      {
        _id: "sub20",
        name: "Educational Toys",
        slug: "educational-toys",
        subSubCategories: [
          { _id: "subsub60", name: "STEM Kits", slug: "stem-kits" },
          { _id: "subsub61", name: "Puzzles", slug: "puzzles" },
          { _id: "subsub62", name: "Building Blocks", slug: "building-blocks" }
        ]
      },
      {
        _id: "sub21",
        name: "Outdoor Play",
        slug: "outdoor-play",
        subSubCategories: [
          { _id: "subsub63", name: "Slides", slug: "slides" },
          { _id: "subsub64", name: "Swings", slug: "swings" },
          { _id: "subsub65", name: "Trampolines", slug: "trampolines" }
        ]
      },
      {
        _id: "sub22",
        name: "Board Games",
        slug: "board-games",
        subSubCategories: [
          { _id: "subsub66", name: "Strategy Games", slug: "strategy-games" },
          { _id: "subsub67", name: "Family Games", slug: "family-games" },
          { _id: "subsub68", name: "Card Games", slug: "card-games" }
        ]
      }
    ]
  },

];


export const CATEGORY_DATA = [
  {
    name: "Phone and Gadget",
    image: "https://gharkomaya.nepalisoftware.com.np/_next/image?url=https%3A%2F%2Fservergharkomaya.nepalisoftware.com.np%2Fuploads%2F5151320d-4d9e-457d-9ceb-9c408e9a493d.png&w=256&q=75",
    bgColor: "bg-gradient-to-br from-green-400 to-blue-500"
  },
  {
    name: "Health and Beauties",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&h=200&fit=crop",
    bgColor: "bg-gradient-to-br from-purple-400 to-pink-400"
  },
  {
    name: "Automotive",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=200&h=200&fit=crop",
    bgColor: "bg-gradient-to-br from-cyan-400 to-blue-400"
  },
  {
    name: "Electronics and electric",
    image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=200&h=200&fit=crop",
    bgColor: "bg-gradient-to-br from-gray-400 to-gray-600"
  },
  {
    name: "Kids Fashions",
    image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=200&h=200&fit=crop",
    bgColor: "bg-gradient-to-br from-pink-400 to-purple-500"
  },
  {
    name: "Sports",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=200&h=200&fit=crop",
    bgColor: "bg-gradient-to-br from-blue-500 to-indigo-600"
  },
  {
    name: "Woman's Fashions",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200&h=200&fit=crop",
    bgColor: "bg-gradient-to-br from-orange-400 to-red-400"
  },
  {
    name: "Man's Fashions",
    image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=200&h=200&fit=crop",
    bgColor: "bg-gradient-to-br from-pink-300 to-pink-400"
  },
  {
    name: "Home and Kitchen",
    image: "https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=200&h=200&fit=crop",
    bgColor: "bg-gradient-to-br from-purple-400 to-indigo-500"
  }
]
