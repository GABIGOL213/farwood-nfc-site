/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Phones open the "add contact" screen only when the card is served as text/vcard.
  async headers() {
    return [
      {
        source: "/farwood-timmerwerken.vcf",
        headers: [{ key: "Content-Type", value: "text/vcard; charset=utf-8" }]
      }
    ];
  }
};

export default nextConfig;
