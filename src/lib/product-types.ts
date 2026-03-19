
export type ProductField = {
    name: string
    label: string
    type: "text" | "number" | "select" | "textarea"
    placeholder?: string
    options?: string[]
    variant?: boolean
  }
  
  export type Variant = {
    id: number
    name: string
    price: string
    image: string
    attributes: Record<string, string>
    sku?: string
    stockQuantity?: string
  }
  
  export const predefinedProductTypes: Record<string, ProductField[]> = {
    "Cake": [
      { name: "flavour", label: "Flavour", type: "select", options: ["Red velvet", "Chocolate", "Vanilla", "Lemon"], variant: true },
      { name: "size", label: "Size (inches)", type: "select", options: ["5", "6", "8", "10", "12"], variant: true },
      { name: "icingType", label: "Icing Type", type: "select", options: ["Buttercream", "Fondant", "Cream Cheese", "Whipped Cream", "Ganache"], variant: true },
    ],
    "Mobile Phone": [
      { name: "storage", label: "Storage", type: "select", options: ["64GB", "128GB", "256GB", "512GB", "1TB"], variant: true },
      { name: "screenSize", label: "Screen Size", type: "select", options: ["5.4\"", "6.1\"", "6.7\"", "6.9\""] },
      { name: "osType", label: "OS Type", type: "select", options: ["iOS", "Android", "HarmonyOS"] },
      { name: "batteryCapacity", label: "Battery Capacity", type: "text", placeholder: "e.g., 4000mAh" },
      { name: "color", label: "Color", type: "select", options: ["Black", "White", "Blue", "Red", "Gold", "Silver"], variant: true },
    ],
    "T-Shirt": [
      { name: "size", label: "Size", type: "select", options: ["XS", "S", "M", "L", "XL", "XXL"], variant: true },
      { name: "color", label: "Color", type: "select", options: ["White", "Black", "Red", "Blue", "Green", "Yellow", "Gray"], variant: true },
      { name: "material", label: "Material", type: "select", options: ["Cotton", "Polyester", "Cotton Blend", "Bamboo"] },
      { name: "fit", label: "Fit", type: "select", options: ["Regular", "Slim", "Relaxed", "Oversized"] },
    ],
    "Generic": [
        { name: 'brand', label: 'Brand', type: 'text', placeholder: 'Product brand' },
        { name: 'model', label: 'Model', type: 'text', placeholder: 'Model number/name' },
        { name: 'weight', label: 'Weight', type: 'text', placeholder: 'Product weight' },
        { name: 'dimensions', label: 'Dimensions', type: 'text', placeholder: 'L x W x H' },
        { name: 'color', label: 'Color', type: 'text', placeholder: 'Available colors', variant: true },
        { name: 'size', label: 'Size', type: 'text', placeholder: 'Size options', variant: true }
    ]
  }
    