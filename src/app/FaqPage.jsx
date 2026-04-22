export default function FAQ() {
  return (
    <div className="min-h-screen bg-white px-16 py-24">

      <h1
        className="text-5xl text-center mb-16"
        style={{
          fontFamily: "Playfair Display, serif",
          color: "#0B3C5D",
        }}
      >
        Frequently Asked Questions
      </h1>

      <div className="max-w-[900px] mx-auto space-y-10 text-gray-700">

        <div>
          <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
            1. What happens if I go over my monthly transaction limit?
          </h3>
          <p className="leading-relaxed">
            We won't stop working. If you consistently exceed your limit, we will discuss moving you to the next tier or applying a small per-transaction fee (typically nominal) to ensure your data remains accurate.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
            2. Are Companies House filing fees included in your price?
          </h3>
          <p className="leading-relaxed">
            No. From February 2026, Companies House fees have increased (e.g., £50 for digital confirmation statements). We handle the filing process as part of your service, but the statutory fees themselves are passed through at cost.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
            3. What is "2026 Compliance" and why does it matter?
          </h3>
          <p className="leading-relaxed">
            New UK accounting rules (FRS 102) take effect for periods starting 1 January 2026. These change how leases and revenue are reported. Our Growth and Enterprise packages include the specialized modelling needed to keep you compliant with these complex new rules.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
            4. What exactly is excluded from the monthly fee?
          </h3>
          <p className="leading-relaxed">
            Our monthly fees cover recurring compliance. One-off projects like HMRC tax investigations, complex R&D tax credit claims, or bespoke M&A advisory are quoted separately based on the value delivered.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
            5. How does the onboarding fee work?
          </h3>
          <p className="leading-relaxed">
            The onboarding fee covers the time required to securely migrate your data, set up your Xero environment, and perform a "health check" on your prior year's records to ensure we start from a clean baseline.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
            6. Do you handle "Making Tax Digital" (MTD)?
          </h3>
          <p className="leading-relaxed">
            Yes. All our packages are MTD-compliant. For self-employed individuals earning over £50,000, we ensure you meet the mandatory quarterly digital reporting requirements starting April 2026.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
            7. Why do you charge an onboarding fee in addition to the first month's fee?
          </h3>
          <p className="leading-relaxed">
            Setting up your accounts correctly is the most time-intensive part of our partnership. The onboarding fee covers the data migration, digital setup, and the "Health Check" we perform on your previous records to ensure there are no legacy errors that could cause future HMRC issues.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
            8. Can I cancel my subscription?
          </h3>
          <p className="leading-relaxed">
            Yes. We believe in earning your business every month. Our standard terms are a 30-day notice period. There are no long-term tie-ins, but we do require a final "Closing Fee" if you leave before your first year-end accounts are completed.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
            9. Do you handle the change-over from my previous accountant?
          </h3>
          <p className="leading-relaxed">
            Absolutely. Once you pay your onboarding fee, we manage the professional clearance process with your previous accountant, ensuring all historical data and tax records are transferred to us securely.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
            10. What is "MTD for Income Tax" and does my package cover it?
          </h3>
          <p className="leading-relaxed">
            From April 2026, self-employed individuals with income over £50,000 must report quarterly to HMRC under Making Tax Digital (MTD). Our Startup and Growth packages are fully compliant and include these mandatory quarterly digital submissions.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2 text-[#0B3C5D]">
            11. Are your prices inclusive of VAT?
          </h3>
          <p className="leading-relaxed">
            No, all prices listed on our website and in quotes exclude VAT (Value Added Tax) at the current UK standard rate. This will be itemized clearly on all invoices.
          </p>
        </div>

      </div>
    </div>
  );
}