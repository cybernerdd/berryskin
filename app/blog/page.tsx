import GenericPage from "@/components/GenericPage";

export default function BlogPage() {
  return (
    <GenericPage
      title="BerrySkin Blog"
      intro="Educational content that compounds organic growth and brand authority."
      items={["Skin Science", "Korean Skincare", "Ingredients", "Routine Building"]}
    />
  );
}
