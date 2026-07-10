import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, contentHead } from "@/components/site/ContentPage";

export const Route = createFileRoute("/size-guide")({
  head: () => contentHead("Size Guide", "Find your perfect fit in MO Fashions Kenya shapewear, bras and activewear. Measurements in cm and inches, plus fit tips.", "/size-guide"),
  component: () => (
    <ContentPage eyebrow="Fit" title="Size guide"
      lead="Between sizes? Size up for comfort, down for firmer compression. Measurements are of the body, not the garment.">
      <h2>How to measure</h2>
      <ul>
        <li><strong>Bust:</strong> Around the fullest part.</li>
        <li><strong>Waist:</strong> The narrowest part, above the belly button.</li>
        <li><strong>Hips:</strong> The fullest part, feet together.</li>
      </ul>
      <h2>Apparel & shapewear</h2>
      <table className="w-full text-sm border border-border my-4">
        <thead className="bg-beige"><tr><th className="p-2 text-left">Size</th><th className="p-2">Bust (cm)</th><th className="p-2">Waist (cm)</th><th className="p-2">Hips (cm)</th></tr></thead>
        <tbody>
          {[["XS","78–82","60–64","86–90"],["S","82–87","64–70","90–95"],["M","87–92","70–75","95–100"],["L","92–99","75–82","100–107"],["XL","99–106","82–90","107–114"],["XXL","106–114","90–98","114–122"],["3XL","114–122","98–106","122–130"],["4XL","122–130","106–114","130–138"],["5XL","130–138","114–122","138–146"]].map((r) => (
            <tr key={r[0]} className="border-t border-border"><td className="p-2 font-medium">{r[0]}</td><td className="p-2 text-center">{r[1]}</td><td className="p-2 text-center">{r[2]}</td><td className="p-2 text-center">{r[3]}</td></tr>
          ))}
        </tbody>
      </table>
      <h2>Bras (band / cup)</h2>
      <p>We stock 32–38 in B–C cups. Not sure? Message us on WhatsApp with your under-bust and full-bust measurements.</p>
    </ContentPage>
  ),
});
