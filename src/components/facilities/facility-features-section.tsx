import { ResponsivePageContainer } from "@/components/layout/responsive-page-container";
import Spacer from "@/components/layout/spacer";
import { accommodationContent, corporateContent, recreationContent } from "@/lib/facilities";

import { FeatureRow } from "./feature-row";

/** Temporary review badges: FACILITIES-1 banner, then one per room, then these rows. */
export const FIRST_FEATURE_IMAGE_NO = 2 + accommodationContent.roomTypes.length;

/*
 * Corporate and other facilities as alternating photo-and-text rows, as on the existing
 * page: the Multi-Purpose Hall (photo left) and the Recreation Room (photo right).
 * Vertical spacing: none of its own; the page places a <Spacer /> above and below it,
 * and the two rows are separated by the same <Spacer />.
 * Server component.
 */
export function FacilityFeaturesSection() {
  const hall = corporateContent;
  const recreation = recreationContent;

  return (
    <div className="bg-ivory">
      <ResponsivePageContainer>
        <FeatureRow
          id={hall.id}
          eyebrow={hall.eyebrow}
          title={hall.title}
          meta={hall.meta}
          paragraph={hall.paragraph}
          listTitle={hall.listTitle}
          list={hall.list}
          cta={hall.cta}
          image={hall.image}
          imageNo={{ page: "facilities", n: FIRST_FEATURE_IMAGE_NO }}
        />
        <Spacer />
        <FeatureRow
          id={recreation.id}
          eyebrow={recreation.eyebrow}
          title={recreation.title}
          meta={recreation.meta}
          paragraph={recreation.paragraph}
          listTitle={recreation.listTitle}
          list={recreation.list}
          image={recreation.image}
          imageNo={{ page: "facilities", n: FIRST_FEATURE_IMAGE_NO + 1 }}

          reverse
        />
      </ResponsivePageContainer>
    </div>
  );
}
