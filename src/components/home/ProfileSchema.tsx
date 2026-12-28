import { profile, profileImage } from "@/data";

export default function ProfileSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: profile.site,
          mainEntity: {
            "@type": "Person",
            name: profile.name,
            jobTitle: profile.role,
            description: profile.description,
            image: profile.site + profileImage,
            sameAs: [profile.linkedin],
          },
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
