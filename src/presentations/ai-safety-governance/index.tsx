import { Deck } from '@revealjs/react';
import {
  SlideAbout,
  SlideActionAuthorization,
  SlideAgenticSystems,
  SlideBehavioralAssurance,
  SlideCapabilityConfinement,
  SlideClose,
  SlideConnect,
  SlideCover,
  SlideEgressControl,
  SlideHook,
  SlideExecutionTraceability,
  SlideIdentityEntitlements,
  SlideIngressTrustControl,
  SlideInterruptRecovery,
  SlideLayer1Divider,
  SlideLayer2Divider,
  SlideLayer3Divider,
  SlideLayers,
  SlideOperatorTrustCalibration,
  SlideProviderGovernance,
  SlideRegistryOwnership,
  SlideSafetyGovernance,
  SlideSupplyChainIntegrity,
} from './slides';

export const meta = {
  slug: 'ai-safety-governance',
  title: 'AI Agent Safety & Governance',
  description: '12 controls across trigger, harness, and model',
} as const;

/** First slide — used as the list thumbnail on the home page. */
export const Preview = SlideCover;

export function AiSafetyGovernance() {
  return (
    <Deck
      config={{
        width: 1280,
        height: 720,
        hash: true,
        transition: 'slide',
        slideNumber: true,
        controls: true,
        progress: true,
        center: false,
      }}
    >
      <SlideCover />
      <SlideAbout />
      <SlideHook />
      <SlideAgenticSystems />
      <SlideSafetyGovernance />
      <SlideLayers />
      <SlideLayer1Divider />
      <SlideIngressTrustControl />
      <SlideOperatorTrustCalibration />
      <SlideRegistryOwnership />
      <SlideLayer2Divider />
      <SlideIdentityEntitlements />
      <SlideCapabilityConfinement />
      <SlideActionAuthorization />
      <SlideEgressControl />
      <SlideExecutionTraceability />
      <SlideBehavioralAssurance />
      <SlideInterruptRecovery />
      <SlideSupplyChainIntegrity />
      <SlideLayer3Divider />
      <SlideProviderGovernance />
      <SlideClose />
      <SlideConnect />
    </Deck>
  );
}
