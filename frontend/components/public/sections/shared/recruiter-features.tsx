import {
  BadgePromotionOutlineIconSVG,
  DiscussionClosed24IconSVG,
  FilterIconSVG,
  MagicIconSVG,
  PostItNoteCheckOutlineIconSVG,
} from "@/assets/icons";
import FeatureCard from "./feature-card";

const RecruiterFeatures = ({
  t,
  isHero = false,
}: {
  t: (key: string) => string;
  isHero?: boolean;
}) => {
  return (
    <div>
      <div className={`mb-2 grid gap-2 md:grid-cols-3 ${isHero ? "grid-cols-3" : "grid-cols-1"}`}>
        <FeatureCard className="!bg-[#F8E8C6]">
          <PostItNoteCheckOutlineIconSVG className="h-8 w-8" />
          <div>
            <p className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
              {t("feature-post")}
            </p>
          </div>
        </FeatureCard>

        <FeatureCard className="!bg-[#F8E8C6]">
          <DiscussionClosed24IconSVG className="h-8 w-8" />
          <div>
            <p className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
              {t("feature-direct")}
            </p>
          </div>
        </FeatureCard>

        <FeatureCard className="!bg-[#F8E8C6]">
          <MagicIconSVG className="h-8 w-8" />
          <div>
            <p className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
              {t("feature-ai-offer")}
            </p>
          </div>
        </FeatureCard>
      </div>
      <div className={`grid gap-2 md:grid-cols-2 ${isHero ? "grid-cols-2" : "grid-cols-1"}`}>
        <FeatureCard className="!bg-[#F8E8C6]">
          <FilterIconSVG className="h-8 w-8" />
          <div>
            <p className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
              {t("feature-filter")}
            </p>
          </div>
        </FeatureCard>

        <FeatureCard className="!bg-[#F8E8C6]">
          <BadgePromotionOutlineIconSVG className="h-8 w-8" />
          <div>
            <p className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
              {t("feature-credits")}
            </p>
          </div>
        </FeatureCard>
      </div>
    </div>
  );
};

export default RecruiterFeatures;
