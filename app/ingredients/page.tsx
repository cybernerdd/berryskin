import GenericPage from "@/components/GenericPage";

export default function IngredientsPage() {
  return (
    <GenericPage
      title="Berry Lab: Ingredients"
      intro="Ingredient education built for trust: what it does, why we use it, and who it is for."
      items={["Niacinamide", "Alpha Arbutin", "Vitamin C", "Zinc Oxide", "Ceramide", "Hyaluronic Acid"]}
    />
  );
}
