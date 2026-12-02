import heroPlumber from "./hero-plumber.jpg";
import aboutBathroom from "./about-bathroom.jpg";
import whyChooseUsPlumber from "./why-choose-us-plumber.jpg";
import emergencyValve from "./emergency-valve.jpg";
import serviceEmergency from "./service-emergency.jpg";
import serviceDrain from "./service-drain.jpg";
import serviceLeak from "./service-leak.jpg";
import serviceWaterHeater from "./service-water-heater.jpg";
import serviceBathroom from "./service-bathroom.jpg";
import servicePipe from "./service-pipe.jpg";
import texturePipes from "./texture-pipes.jpg";

export const images = {
  "hero-plumber": heroPlumber,
  "about-bathroom": aboutBathroom,
  "why-choose-us-plumber": whyChooseUsPlumber,
  "emergency-valve": emergencyValve,
  "service-emergency": serviceEmergency,
  "service-drain": serviceDrain,
  "service-leak": serviceLeak,
  "service-water-heater": serviceWaterHeater,
  "service-bathroom": serviceBathroom,
  "service-pipe": servicePipe,
  "texture-pipes": texturePipes,
} as const;

export type ImageKey = keyof typeof images;
