import { staticData } from '../data/solarSystemData';
import { Scaling } from '../data/constants';

export const mercuryRadiusInMeters = staticData.mercuryRadius * 1000;
export const venusRadiusInMeters = staticData.venusRadius * 1000;
export const earthRadiusInMeters = staticData.earthRadius * 1000;
export const marsRadiusInMeters = staticData.marsRadius * 1000;
export const jupiterRadiusInMeters = staticData.jupiterRadius * 1000;
export const saturnRadiusInMeters = staticData.saturnRadius * 1000;
export const uranusRadiusInMeters = staticData.uranusRadius * 1000;
export const neptuneRadiusInMeters = staticData.neptuneRadius * 1000;
export const plutoRadiusInMeters = staticData.plutoRadius * 1000;

export const sizeMercury = (mercuryRadiusInMeters / Scaling.PLANET_SCALE);
export const sizeVenus = venusRadiusInMeters / Scaling.PLANET_SCALE;
export const sizeEarth = earthRadiusInMeters / Scaling.PLANET_SCALE;
export const sizeMars = marsRadiusInMeters / Scaling.PLANET_SCALE;
export const sizeJupiter = jupiterRadiusInMeters / Scaling.PLANET_SCALE;
export const sizeSaturn = saturnRadiusInMeters / Scaling.PLANET_SCALE;
export const sizeUranus = uranusRadiusInMeters / Scaling.PLANET_SCALE;
export const sizeNeptune = neptuneRadiusInMeters / Scaling.PLANET_SCALE;
export const sizePluto = (plutoRadiusInMeters / Scaling.PLANET_SCALE) * 20;

export const mercurySemiMajorAxis = staticData.distanceSunToMercury * 1000;
export const mercuryEccentricity = staticData.eccentricities.mercury;
export const mercuryPerihelion = mercurySemiMajorAxis * (1 - mercuryEccentricity);

export const venusSemiMajorAxis = staticData.distanceSunToVenus * 1000;
export const venusEccentricity = staticData.eccentricities.venus;
export const venusPerihelion = venusSemiMajorAxis * (1 - venusEccentricity);

export const earthSemiMajorAxis = staticData.distanceSunToEarth * 1000;
export const earthEccentricity = staticData.eccentricities.earth;
export const earthPerihelion = earthSemiMajorAxis * (1 - earthEccentricity);

export const marsSemiMajorAxis = staticData.distanceSunToMars * 1000;
export const marsEccentricity = staticData.eccentricities.mars;
export const marsPerihelion = marsSemiMajorAxis * (1 - marsEccentricity);

export const jupiterSemiMajorAxis = staticData.distanceSunToJupiter * 1000;
export const jupiterEccentricity = staticData.eccentricities.jupiter;
export const jupiterPerihelion = jupiterSemiMajorAxis * (1 - jupiterEccentricity);

export const saturnSemiMajorAxis = staticData.distanceSunToSaturn * 1000;
export const saturnEccentricity = staticData.eccentricities.saturn;
export const saturnPerihelion = saturnSemiMajorAxis * (1 - saturnEccentricity);

export const uranusSemiMajorAxis = staticData.distanceSunToUranus * 1000;
export const uranusEccentricity = staticData.eccentricities.uranus;
export const uranusPerihelion = uranusSemiMajorAxis * (1 - uranusEccentricity);

export const neptuneSemiMajorAxis = staticData.distanceSunToNeptune * 1000;
export const neptuneEccentricity = staticData.eccentricities.neptune;
export const neptunePerihelion = neptuneSemiMajorAxis * (1 - neptuneEccentricity);

export const plutoSemiMajorAxis = staticData.distanceSunToPluto * 1000;
export const plutoEccentricity = staticData.eccentricities.pluto;
export const plutoPerihelion = plutoSemiMajorAxis * (1 - plutoEccentricity);
