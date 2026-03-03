import GenericPage from "@/components/GenericPage";

export default function ShopPage() {
  return (
    <GenericPage
      title="Shop BerrySkin"
      intro="Browse products by routine stage, concern, or value-first bundle kits."
      items={["All Products", "Bundles", "By Concern", "By Routine"]}
    />
  );
}
