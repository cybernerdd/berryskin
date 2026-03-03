import GenericPage from "@/components/GenericPage";

export default function HelpPage() {
  return (
    <GenericPage
      title="Help Center"
      intro="Support pages for FAQ, shipping, returns, and contact."
      items={["FAQ", "Shipping", "Returns", "Contact"]}
    />
  );
}
