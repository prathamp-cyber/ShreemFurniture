import HeroSection from '@/components/HeroSection';
import ExperiencePortals from '@/components/ExperiencePortals';
import ProjectEstimator from '@/components/ProjectEstimator';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import MaterialLibrary from '@/components/MaterialLibrary';
import Product3DViewer from '@/components/Product3DViewer';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ExperiencePortals />
      <ProjectEstimator />
      <BeforeAfterSlider />
      <MaterialLibrary />
      <Product3DViewer />
    </>
  );
}
