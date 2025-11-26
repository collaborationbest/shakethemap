import {
  DangerWavesIconSVG,
  JobResponsibilityBagHandIconSVG,
  MagicIconSVG,
  MapLightIconSVG,
  People12RegularIconSVG,
} from "@/assets/icons";
import FeatureCard from "./feature-card";

const CandidateFeatures = ({
  t,
  isHero = false,
}: {
  t: (key: string) => string;
  isHero?: boolean;
}) => {
  return (
    <div>
      <div className={`mb-2 grid gap-2 md:grid-cols-3 ${isHero ? "grid-cols-3" : "grid-cols-1"}`}>
        <FeatureCard>
          <MapLightIconSVG className="h-8 w-8" />
          <div>
            <p className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
              {t("feature-geolocated")}
            </p>
          </div>
        </FeatureCard>

        <FeatureCard>
          <People12RegularIconSVG className="h-8 w-8" />
          <div>
            <p className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
              {t("feature-chat")}
            </p>
          </div>
        </FeatureCard>

        <FeatureCard>
          <MagicIconSVG className="h-8 w-8" />
          <div>
            <p className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
              {t("feature-ai")}
            </p>
          </div>
        </FeatureCard>
      </div>
      <div className={`grid gap-2 md:grid-cols-2 ${isHero ? "grid-cols-2" : "grid-cols-1"}`}>
        <FeatureCard>
          <DangerWavesIconSVG className="h-8 w-8" />
          <div>
            <p className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
              {t("feature-alerts")}
            </p>
          </div>
        </FeatureCard>

        <FeatureCard>
          <JobResponsibilityBagHandIconSVG className="h-8 w-8" />
          <div>
            <p className="font-normal text-[#0A021D] text-[16px] leading-[120%] tracking-[1%]">
              {t("feature-essential-jobs")}
            </p>
          </div>
        </FeatureCard>
      </div>
    </div>
  );
};

export default CandidateFeatures;
