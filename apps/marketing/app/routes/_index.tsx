import type { MetaFunction, LoaderFunction } from "react-router";
import { useLoaderData } from "react-router";
import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
import homepageContent from "../../content/homepage.json";
import settingsContent from "../../content/settings.json";
import { TrackedButton } from "@repo/ui/analytics";

export const meta: MetaFunction = () => {
  return [
    { title: `${settingsContent.siteName} | High Speed Engineering` },
    { name: "description", content: settingsContent.siteDescription },
    { property: "og:title", content: `${settingsContent.siteName} | High Speed Engineering` },
    { property: "og:description", content: settingsContent.siteDescription },
    { name: "twitter:card", content: "summary_large_image" },
  ];
};

export const loader: LoaderFunction = async () => {
  return { homepage: homepageContent, settings: settingsContent };
};

// Dynamic icon component
function Icon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (LucideIcons as Record<string, React.ComponentType<{ className?: string }>>)[name];
  if (!IconComponent) return null;
  return <IconComponent className={className} />;
}

export default function Index() {
  const { homepage } = useLoaderData<{ homepage: typeof homepageContent }>();

  return (
    <div className="min-h-screen bg-[#FBFBFD]">
      {/* Hero Section */}
      <section className="flex min-h-[80vh] items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="glass-panel p-12 rounded-[16px] text-center max-w-2xl"
        >
          <h1 className="text-5xl font-bold tracking-tight text-[#1D1D1F]">
            {homepage.hero.title}{" "}
            <span className="text-[#0071E3]">{homepage.hero.titleHighlight}</span>{" "}
            Template
          </h1>
          <p className="mt-4 text-xl text-[#86868B]">
            {homepage.hero.subtitle}
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <TrackedButton
              trackName="hero_cta_primary_clicked"
              trackProps={{ location: 'hero' }}
              className="px-6 py-3 bg-[#0071E3] text-white rounded-full font-medium hover:bg-[#0077ED] transition-colors shadow-lg shadow-blue-500/20"
            >
              {homepage.hero.ctaPrimary}
            </TrackedButton>
            <TrackedButton
              trackName="hero_cta_secondary_clicked"
              trackProps={{ location: 'hero' }}
              className="px-6 py-3 bg-white border border-[#00000012] text-[#1D1D1F] rounded-full font-medium hover:bg-[#F5F5F7] transition-colors"
            >
              {homepage.hero.ctaSecondary}
            </TrackedButton>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#1D1D1F] mb-12">
            Everything You Need
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homepage.features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 bg-white rounded-2xl border border-[#00000008] hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-[#0071E3]/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon name={feature.icon} className="w-6 h-6 text-[#0071E3]" />
                </div>
                <h3 className="text-lg font-semibold text-[#1D1D1F]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[#86868B]">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-[#1D1D1F]">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {homepage.cta.title}
          </h2>
          <p className="text-[#86868B] mb-8">
            {homepage.cta.description}
          </p>
          <motion.a
            href="https://github.com/cabyz/zen-test"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-[#0071E3] text-white rounded-full font-medium hover:bg-[#0077ED] transition-colors"
          >
            {homepage.cta.buttonText}
          </motion.a>
        </div>
      </section>
    </div>
  );
}
